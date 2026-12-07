"""VTUBER INSIGHT v2.7: serialized tasks, persistent attempt records, safe Git saves.
Only invoked in GitHub Actions. No API calls are made directly by this module.
The public website artifact excludes the operational state file.
"""
import ast
import json
import os
import subprocess
import sys
import uuid
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

STATE = Path('automation_state.json')
DATA = ['briefings.js', 'events.js', 'markets.js', 'popular.js']
KST = ZoneInfo('Asia/Seoul')
SITES = ('BOOTH', '아트머그', '크레페', '에덴월드')
SCHEDULES = {
    '17 23 * * 0': 'briefing',      # Monday 08:17 KST (Sunday UTC)
    '23 0 * * *': 'calendar',       # daily 09:23 KST
    '37 1 * * 1': 'market',         # Monday 10:37 KST
    '13 2 * * 1': 'booth_popular',  # Monday 11:13 KST
    '43 2 * * 1': 'domestic_popular',# Monday 11:43 KST
    '47 4 * * 1': 'briefing',       # Monday 13:47 fallback
    '17 23 * * 1': 'briefing',      # Tuesday 08:17 fallback
}


def current_date():
    return datetime.now(KST).date()


def monday(day):
    return day - timedelta(days=day.weekday())


def stamp():
    return datetime.now(KST).isoformat(timespec='seconds')


def load_state():
    if not STATE.exists():
        return {'version': 1, 'attempts': {}}
    state = json.loads(STATE.read_text(encoding='utf-8'))
    if state.get('version') != 1 or not isinstance(state.get('attempts'), dict):
        raise ValueError('Invalid automation state; refusing paid work')
    return state


def save_state(state):
    tmp = STATE.with_suffix('.tmp')
    tmp.write_text(json.dumps(state, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    tmp.replace(STATE)


def git(*args, check=True, capture=False):
    return subprocess.run(['git', *args], check=check, text=True,
                          capture_output=capture)


def save_git(message):
    """Never force push; reconcile disjoint changes, stop on a real conflict."""
    git('add', '--', *DATA, str(STATE))
    if git('diff', '--cached', '--quiet', check=False).returncode == 0:
        return
    git('commit', '-m', message)
    for attempt in range(3):
        git('fetch', 'origin', 'main')
        if git('rebase', 'origin/main', check=False).returncode:
            git('rebase', '--abort', check=False)
            raise RuntimeError('Git conflict: stopped without overwriting remote data. See recovery artifact.')
        if git('push', 'origin', 'HEAD:main', check=False).returncode == 0:
            return
    raise RuntimeError('Git push failed after three safe attempts; no force push used.')


def regular_exists(day):
    from generate_briefing import read_archive
    return any(x['date'] == str(day) and x.get('edition') != 'test'
               and x.get('status') != '시험 발행'
               and not x.get('note', '').startswith('수동 시험 발행')
               for x in read_archive())


def select_operation(event, schedule, manual):
    if event == 'push':
        return 'deploy'
    if event == 'schedule':
        if schedule not in SCHEDULES:
            raise ValueError('Unrecognized cron; no paid action')
        return SCHEDULES[schedule]
    if event == 'workflow_dispatch':
        return manual or 'deploy'
    raise ValueError('Unsupported trigger; no paid action')


def tasks(operation, today, target='', site='전체'):
    week = monday(today)
    if operation == 'deploy':
        return []
    if operation == 'briefing':
        day = date.fromisoformat(target) if target else week
        if day > today or day.weekday() != 0:
            raise ValueError('Briefing date must be a current or past Monday (YYYY-MM-DD)')
        return [('briefing', str(day), ['generate_briefing.py'], {'BRIEFING_DATE': str(day), 'TEST_RUN': 'false'})]
    if operation in ('calendar', 'calendar_priority', 'calendar_general'):
        scopes = ('priority', 'general') if operation == 'calendar' else (operation.split('_', 1)[1],)
        return [(f'calendar:{scope}', str(today), ['update_extras.py', 'calendar', scope], {}) for scope in scopes]
    if operation == 'market':
        if site not in ('전체', *SITES):
            raise ValueError('Invalid marketplace')
        return [(f'market:{s}', str(week), ['update_extras.py', 'market', s], {'TEST_RUN':'false'}) for s in (SITES if site == '전체' else (site,))]
    if operation == 'booth_popular':
        return [('booth_popular', str(week), ['refresh_popular.py'], {})]
    if operation == 'domestic_popular':
        domestic = SITES[1:]
        if site not in ('전체', *domestic):
            raise ValueError('Choose a domestic marketplace or 전체')
        return [(f'domestic_popular:{s}', str(week), ['refresh_domestic_popular.py', s], {}) for s in (domestic if site == '전체' else (site,))]
    raise ValueError('Unrecognized operation')


def run_child(command, extra_env):
    usage = {'reported_responses': 0, 'input_tokens': 0, 'output_tokens': 0, 'cached_tokens': 0}
    auth_stop = False
    booth_partial = False
    # Disable workflow command parsing for untrusted child output.
    token = uuid.uuid4().hex
    print(f'::stop-commands::{token}', flush=True)
    try:
        with subprocess.Popen([sys.executable, '-u', *command], env={**os.environ, **extra_env},
                              stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                              text=True, encoding='utf-8', errors='replace') as child:
            for line in child.stdout:
                print(line.rstrip(), flush=True)
                if any(x in line for x in ('OpenAI HTTP 401','OpenAI HTTP 403','OpenAI HTTP 429','OPENAI_API_KEY missing','OPENAI_API_KEY secret missing','OpenAI HTTP status: 401','OpenAI HTTP status: 403','OpenAI HTTP status: 429')):
                    auth_stop = True
                if 'Popular list unavailable:' in line:
                    booth_partial = True
                if 'API usage:' in line:
                    try:
                        record = ast.literal_eval(line.split('API usage:',1)[1].strip())
                        usage['reported_responses'] += 1
                        for k in ('input_tokens','output_tokens'):
                            usage[k] += int(record.get(k) or 0)
                        usage['cached_tokens'] += int((record.get('input_tokens_details') or {}).get('cached_tokens') or 0)
                    except (ValueError, SyntaxError, TypeError, AttributeError):
                        pass
            code = child.wait()
    finally:
        print(f'::{token}::', flush=True)
    return (code == 0 and not booth_partial), auth_stop, usage


def output(name, value):
    path = os.environ.get('GITHUB_OUTPUT')
    if path:
        with open(path, 'a', encoding='utf-8') as f:
            f.write(f'{name}={value}\n')


def summary(lines):
    path = os.environ.get('GITHUB_STEP_SUMMARY')
    if path:
        with open(path, 'a', encoding='utf-8') as f:
            f.write('\n'.join(lines) + '\n')
    print('\n'.join(lines), flush=True)


def run():
    event = os.environ.get('EVENT_NAME','')
    operation = select_operation(event, os.environ.get('EVENT_SCHEDULE',''), os.environ.get('OPERATION',''))
    today = current_date()
    selected = tasks(operation, today, os.environ.get('BRIEFING_DATE','') if event=='workflow_dispatch' else '',
                     os.environ.get('MARKET_SITE','전체') or '전체')
    retry = event == 'workflow_dispatch' and os.environ.get('RETRY_ATTEMPT') == 'true'
    state = load_state()
    git('config', 'user.name', 'github-actions[bot]')
    git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com')
    lines = ['### VTUBER INSIGHT 2.7 investigation results', f'- Operation: {operation}', f'- Date (KST): {today}']
    partial = False
    blocked = False
    if not selected:
        lines.append('- Deploy only: no OpenAI API call')
    for name, period, command, env in selected:
        # Reload after safe rebase (state may include remote nonconflicting changes).
        state = load_state(); key = f'{name}@{period}'
        prior = state['attempts'].get(key)
        if name == 'briefing' and regular_exists(period):
            lines.append(f'- {name} {period}: skipped (regular edition already exists)'); continue
        if prior and not retry:
            lines.append(f'- {name} {period}: skipped (already attempted: {prior.get("status","unknown")}; explicit retry required)')
            if prior.get('status') != 'success': partial = True
            continue
        if blocked:
            lines.append(f'- {name} {period}: skipped (API authentication/quota issue)'); partial = True; continue
        # Persist an attempt before paid work so automatic fallback cannot duplicate a failed/interrupted call.
        attempts = list((prior or {}).get('history', []))
        record = {'started': stamp(), 'status':'started', 'run_id':os.environ.get('GITHUB_RUN_ID',''), 'history':attempts}
        state['attempts'][key] = record
        save_state(state); save_git(f'Automation: reserve {name} {period}')
        ok, blocked, usage = run_child(command, env)
        state = load_state()
        record = state['attempts'][key]
        result = {'started':record['started'], 'finished':stamp(), 'status':'success' if ok else 'failure',
                  'run_id':record.get('run_id',''), 'usage':usage}
        record.update(result)
        record['history'] = record.get('history', []) + [result]
        save_state(state)
        # Preserve valid output even when one part of the investigation failed.
        save_git(f'Automation: save {name} {period}')
        partial = partial or not ok
        lines.append(f'- {name} {period}: {result["status"]} · reported responses {usage["reported_responses"]} · input {usage["input_tokens"]} · output {usage["output_tokens"]}')
    lines.append('- Token counts are from returned API usage, not billing charges; failed requests may still incur charges.')
    summary(lines)
    output('partial','true' if partial else 'false')


if __name__ == '__main__':
    run()

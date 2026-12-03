# VTUBER INSIGHT

## 배포
1. GitHub에서 vtuber-insight 공개 저장소를 생성합니다.
2. index.html, app.js, briefings.js, .nojekyll을 main 브랜치 루트에 업로드합니다.
3. Settings → Pages → Deploy from a branch → main / (root) → Save.
4. Pages에 표시된 주소에서 확인합니다. 공개 페이지이므로 개인정보 및 비공개 자료를 넣지 않습니다.

## 업데이트
briefings.js의 window.BRIEFINGS 배열에 날짜별 객체를 추가합니다. 기존 날짜는 중복 추가하지 않고 갱신합니다. 스키마는 기존 객체를 참고하세요. 기존 파일을 먼저 읽고 변경 후 JSON 문법과 날짜 중복을 검사합니다. GitHub 커밋 후 Pages가 다시 배포합니다.

## 기존 예약 브리핑 연동
저장소 생성 후 ChatGPT GitHub 연결에서 해당 저장소 접근 및 쓰기 권한을 허용합니다. 기존 월요일 09:00 예약 작업에 아래 지시를 추가합니다. 먼저 수동 테스트 커밋을 진행하고 예약 실행 권한도 확인합니다.

> 기존 브리핑 형식을 유지하고 결과를 채팅에도 전달한다. GitHub 저장소 Yeo-gwan-gu/vtuber-insight의 main 브랜치 briefings.js를 읽고, 발행일(한국 시간 YYYY-MM-DD)을 기준으로 기존 배열을 보존하며 동일 날짜는 교체한다. 신규 객체는 date,title,tags,status(신규 발행),items(각 title,change,why,action,sources 배열의 label,url),note를 포함한다. 출처는 실제 확인된 URL만 사용한다. 의미 있는 변화가 없으면 items를 빈 배열로 두고 note에 명시한다. JSON 문법과 날짜 중복을 검증한 후 GitHub 파일 갱신 도구로 커밋한다. 커밋 성공 여부를 보고하며 실패 시 성공했다고 말하지 말고 브리핑과 복사용 데이터만 제공한다. 개인정보는 공개 저장소에 기록하지 않는다.

예약 실행에서 GitHub 쓰기 권한이 제공되지 않으면 자동 업로드는 작동하지 않습니다. 이 경우 채팅에서 결과를 받아 briefings.js를 수동 갱신하거나 별도 API 연동을 구성해야 합니다.

## 복원 상태
8회 발행 이력, 7회 요약/일부, 1회 원문 확보(출처 인용 마커를 제외하고 구조화). 원래 답변의 사실을 독립 재검증하지 않았습니다.

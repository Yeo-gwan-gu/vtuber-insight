window.BRIEFINGS = [
  {
    "date": "2026-10-12",
    "title": "VRM Add-on 4.10.0 / 4.10.1 · VRM Toolkit 1.0.19 · Unity 6000.6.5f1",
    "tags": [
      "VRM",
      "Unity"
    ],
    "status": "기록 보강",
    "items": [
      {
        "title": "VRM Add-on 4.10.0 / 4.10.1",
        "change": "공식 변경 이력 재조사: 10월 10일 4.10.0은 스프링 본 제한 기능을 실험적으로 지원했고, 4.10.1은 VRM 0 모델을 가져올 때 특정 조건에서 블렌드셰이프와 메시 연결이 끊기는 문제를 수정했다. 10월 11일 4.10.2는 VRM 1의 표정과 메시 연결 문제를 수정했다.",
        "why": "VRM 내보내기와 물리 효과의 안정성을 확인할 필요가 있다.",
        "action": "원본과 재임포트 복사본에서 눈 깜빡임·모음 표정·복합 표정을 확인하고 헤어 물리 움직임을 비교한다. 실험 기능은 납품 전 고객 앱의 지원 여부를 확인한다.",
        "sources": [
          {
            "label": "VRM Add-on 공식 변경 이력",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/blob/main/CHANGELOG.md"
          }
        ],
        "priority": "보통",
        "scope": "VRM 0 및 VRM 1 재임포트, 실험적 스프링 본 제한 기능. 각 버전의 수정 범위는 서로 다르다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "공식 변경 이력 재조사. 실험 기능을 모든 방송 앱에서 지원한다고 단정하지 않음."
      },
      {
        "title": "VRM Toolkit 1.0.19",
        "change": "당시 기록은 매핑 및 검증 관련 변경을 언급한다. 세부 항목 및 원문 링크는 미확보.",
        "why": "휴머노이드 매핑 오류를 납품 전에 발견하는 데 관련된다.",
        "action": "본 매핑과 검증 결과를 기존 버전과 비교한다.",
        "sources": [],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      },
      {
        "title": "Unity 6000.6.5f1",
        "change": "당시 브리핑에서 해당 버전이 소개됐다. 구체적인 수정 항목은 미확보.",
        "why": "버전 변경은 제작 환경 호환성에 영향을 줄 수 있다.",
        "action": "공식 릴리스 노트에서 현재 작업과 관련된 수정만 확인한다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.5f1"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      }
    ],
    "note": "기존 브리핑 기록과 2026-12-03 공식 자료 재조사를 결합했습니다. 항목별 확인 한계를 참조하세요. 전체 원문 복원은 아닙니다."
  },
  {
    "date": "2026-10-19",
    "title": "PhotoBooth 0.1.5 · Unity 6000.6.6f1",
    "tags": [
      "제작 툴",
      "Unity"
    ],
    "status": "기록 보강",
    "items": [
      {
        "title": "PhotoBooth 0.1.5",
        "change": "당시 브리핑에서 NiloToon 촬영 관련 조정이 언급됐다.",
        "why": "아바타 포트폴리오 이미지의 셰이딩과 촬영 결과에 관련된다.",
        "action": "같은 아바타를 기존 설정과 새 설정으로 촬영해 얼굴, 헤어, 외곽선을 비교한다.",
        "sources": [
          {
            "label": "제작자 BOOTH 페이지",
            "url": "https://raming.booth.pm/items/8949856"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      },
      {
        "title": "Unity 6000.6.6f1",
        "change": "당시 기록은 안정성 수정이 포함됐다고 설명했다. 세부 수정 항목은 미확보.",
        "why": "제작 중인 프로젝트에 관련된 수정인지 먼저 확인해야 한다.",
        "action": "릴리스 노트를 검토하고 복사본으로 임포트와 빌드를 검사한다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.6f1"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      }
    ],
    "note": "기존 브리핑 기록과 2026-12-03 공식 자료 재조사를 결합했습니다. 항목별 확인 한계를 참조하세요. 전체 원문 복원은 아닙니다."
  },
  {
    "date": "2026-10-26",
    "title": "Blender 4.5.15 / 5.2.3 LTS · Unity 6000.6.7f1",
    "tags": [
      "Blender",
      "Unity"
    ],
    "status": "기록 보강",
    "items": [
      {
        "title": "Blender 4.5.15 / 5.2.3 LTS",
        "change": "당시 브리핑에서 텍스처 유실 및 셰이프키 관련 충돌 수정이 언급됐다. 버전별 정확한 대응 관계는 미확보.",
        "why": "텍스처와 표정 데이터의 보존은 아바타 납품 품질에 중요하다.",
        "action": "복사본에서 텍스처 경로, 셰이프키 편집 및 재출력을 확인한다.",
        "sources": [
          {
            "label": "Blender 4.5 LTS",
            "url": "https://www.blender.org/releases/4-5/"
          },
          {
            "label": "Blender 5.2 LTS",
            "url": "https://www.blender.org/releases/5-2/"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      },
      {
        "title": "Unity 6000.6.7f1",
        "change": "10월 21일 릴리스. 공식 노트는 Autodesk FBX SDK를 2020.3.11로 갱신하여 FBX 파싱의 버퍼 오버플로 취약점 두 건을 해결했다고 설명한다.",
        "why": "FBX 교환 및 애니메이션 기반 제작 과정에 관련된다.",
        "action": "외부 FBX를 받는 제작 환경의 패치 여부를 점검하고 복사본에서 머티리얼·본 매핑·BlendShape 보존을 검사한다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트",
            "url": "https://unity.com/kr/releases/editor/whats-new/6000.6.7f1"
          }
        ],
        "priority": "높음",
        "scope": "Unity의 모델 임포트 및 FBX 처리. 이전 기록의 애니메이션 이벤트 세부 변경은 독립 확인하지 못했다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "공식 릴리스 노트 및 아카이브 재조사."
      }
    ],
    "note": "기존 브리핑 기록과 2026-12-03 공식 자료 재조사를 결합했습니다. 항목별 확인 한계를 참조하세요. 전체 원문 복원은 아닙니다."
  },
  {
    "date": "2026-11-02",
    "title": "VRM Add-on 4.10.3 · VMagicMirror 5.2.0 · Unity 6000.3.27f2",
    "tags": [
      "VRM",
      "Unity",
      "제작 툴"
    ],
    "status": "기록 보강",
    "items": [
      {
        "title": "VRM Add-on 4.10.3",
        "change": "10월 29일 공식 변경 이력에는 릴리스 파이프라인 실행만 기재되어 있다. 이전 복원본의 MMD 콜라이더 오류 수정 주장은 해당 기록에서 확인되지 않아 정정한다.",
        "why": "배포 작업과 실제 기능 개선을 구분해야 불필요한 제작 환경 변경을 피할 수 있다.",
        "action": "현재 버전에서 재임포트 및 물리 효과가 정상이라면 변경을 보류하고 실제 오류가 발생할 때 해당 이슈와 수정 버전을 확인한다.",
        "sources": [
          {
            "label": "VRM Add-on 공식 변경 이력",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/blob/main/CHANGELOG.md"
          }
        ],
        "priority": "보통",
        "scope": "4.10.3 자체의 사용자 대상 기능 수정은 확인되지 않았다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "업데이트 필요 근거 부족.",
        "limit": "공식 변경 이력 기준. 별도 MMD 오류 수정 근거 미확보."
      },
      {
        "title": "VMagicMirror 5.2.0",
        "change": "당시 브리핑에서 URP 셰이더 및 Perfect Sync 보정이 언급됐다.",
        "why": "얼굴 표정 트래킹과 렌더링을 검수할 때 관련된다.",
        "action": "표정 프리셋과 얼굴 셰이딩을 실제 방송 설정에서 확인한다.",
        "sources": [
          {
            "label": "VMagicMirror 변경 기록",
            "url": "https://malaybaku.github.io/VMagicMirror/en/changelog"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      },
      {
        "title": "Unity 6000.3.27f2",
        "change": "당시 기록에서 FBX 및 패키지 보안 수정이 언급됐다.",
        "why": "FBX를 사용하는 제작 환경의 유지보수와 관련된다.",
        "action": "현재 사용 중인 Unity 계열의 릴리스 노트와 패키지 호환성을 확인한다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트",
            "url": "https://unity.com/releases/editor/whats-new/6000.3.27f2"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      }
    ],
    "note": "기존 브리핑 기록과 2026-12-03 공식 자료 재조사를 결합했습니다. 항목별 확인 한계를 참조하세요. 전체 원문 복원은 아닙니다."
  },
  {
    "date": "2026-11-09",
    "title": "VRM Add-on 4.10.4 · Unity 6000.6.8f1",
    "tags": [
      "VRM",
      "Unity"
    ],
    "status": "기록 보강",
    "items": [
      {
        "title": "VRM Add-on 4.10.4",
        "change": "11월 4일 공식 변경 이력은 본 할당 처리 시간 13.3% 감소와 VRM 1 표정 미리보기 처리 시간 56.3% 감소를 명시한다.",
        "why": "본 매핑과 표정 설정 작업의 대기 시간을 줄일 가능성이 있다.",
        "action": "같은 모델에서 본 매핑과 표정 미리보기를 각각 3회 측정하고 기존 작업 환경에서 발생하는 대기 시간을 비교한다.",
        "sources": [
          {
            "label": "VRM Add-on 공식 변경 이력",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/blob/main/CHANGELOG.md"
          }
        ],
        "priority": "보통",
        "scope": "본 매핑 처리와 VRM 1 표정 미리보기. 방송 프레임이나 모델 자체 성능 개선을 뜻하지 않는다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "공식 수치 확인. 측정 환경 및 개인 PC 재현 성능은 미확인."
      },
      {
        "title": "Unity 6000.6.8f1",
        "change": "당시 기록에서 Avatar Configuration 및 Animation Preview 오류 수정이 언급됐다.",
        "why": "휴머노이드 본 설정과 애니메이션 미리보기 검수에 관련된다.",
        "action": "복사본에서 Avatar Configuration과 애니메이션 미리보기를 다시 검사한다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.8f1"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      }
    ],
    "note": "기존 브리핑 기록과 2026-12-03 공식 자료 재조사를 결합했습니다. 항목별 확인 한계를 참조하세요. 전체 원문 복원은 아닙니다."
  },
  {
    "date": "2026-11-16",
    "title": "Blender 5.3 / 5.2.4 · VRM Add-on 4.10.5 · Unity 6000.6.9f1 · 채용공고",
    "tags": [
      "Blender",
      "VRM",
      "Unity",
      "시장 동향"
    ],
    "status": "기록 보강",
    "items": [
      {
        "title": "Blender 5.3 / 5.2.4 LTS",
        "change": "당시 브리핑에서 EEVEE Material Lighting 및 다중 셰이프키 복제가 언급됐다. 5.2.4 LTS 유지 권고도 있었다.",
        "why": "표정 제작과 셰이딩 테스트에 활용할 수 있으나 작업 환경 호환성이 우선이다.",
        "action": "납품 프로젝트는 안정 버전을 유지하고 별도 복사본에서 새 기능을 시험한다.",
        "sources": [
          {
            "label": "Blender 5.3",
            "url": "https://www.blender.org/releases/5-3/"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      },
      {
        "title": "VRM Add-on 4.10.5",
        "change": "11월 11일 공식 변경 이력에서 Blender 5.3 지원이 확인된다.",
        "why": "Blender 버전 변경 시 VRM 내보내기 호환성을 검토할 근거가 된다.",
        "action": "복사본에서 애드온 활성화, 본 매핑, 표정, VRM 내보내기, 방송 앱 임포트를 순서대로 시험한다.",
        "sources": [
          {
            "label": "VRM Add-on 공식 변경 이력",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/blob/main/CHANGELOG.md"
          }
        ],
        "priority": "보통",
        "scope": "Blender 5.3 호환성. 타 애드온과 방송 앱의 호환성까지 보증하지 않는다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "공식 변경 이력 재조사."
      },
      {
        "title": "Unity 6000.6.9f1",
        "change": "기존 제목에 해당 버전이 포함됐다. 세부 변경 사항은 미확보.",
        "why": "현재 제작 환경에 해당하는 수정인지 확인할 필요가 있다.",
        "action": "공식 릴리스 노트를 확인하고 관련 변경만 적용한다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.9f1"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      },
      {
        "title": "채용공고 / 시장 동향",
        "change": "기존 제목에 채용공고가 포함됐다. 기업명, 모집 내용 및 원문은 미확보.",
        "why": "단일 채용 사례로 시장 전체 수요를 판단할 수 없다.",
        "action": "원문 확보 전에는 시장 수요 변화의 근거로 사용하지 않는다.",
        "sources": [],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "당시 기록의 세부 변경은 독립 확인되지 않았습니다. 링크는 참고 위치이며 실무 권고는 재작성했습니다."
      }
    ],
    "note": "기존 브리핑 기록과 2026-12-03 공식 자료 재조사를 결합했습니다. 항목별 확인 한계를 참조하세요. 전체 원문 복원은 아닙니다."
  },
  {
    "date": "2026-11-23",
    "title": "MELIGO Creator 1.2",
    "tags": [
      "제작 툴"
    ],
    "status": "기록 보강",
    "items": [
      {
        "title": "MELIGO Creator 1.2.14 Beta — 촬영 워크플로",
        "change": "11월 17일 베타 공지: 카메라 설정 분리, 캐릭터의 지정 부위 추적, 구도 순서와 전환·반복 재생, FOV 조작 개선이 포함됐다. NiloToon 재설정 옵션도 제거됐다. 당시 기본 공개 버전은 1.2.13이었다.",
        "why": "아바타의 얼굴·전신·손동작을 일정한 구도로 촬영하는 포트폴리오 제작에 유용하다.",
        "action": "복사본에서 얼굴·전신 구도 2개를 만들고 전환 시간을 설정한다. 기존 단축키를 다시 지정하고 NiloToon 결과를 기본 버전과 비교한다.",
        "sources": [
          {
            "label": "MELIGO 공식 Steam 공지 · 2026-11-17",
            "url": "https://steamcommunity.com/app/2138250/allnews/?l=koreana"
          }
        ],
        "priority": "보통",
        "scope": "Steam 베타의 카메라 및 셰이더 처리. 기존 구도 단축키는 재설정 필요.",
        "business": "상품 상세 페이지 및 쇼케이스에 동일한 조명과 카메라 구도를 적용하면 표현 품질을 비교하기 쉽다.",
        "decision": "베타는 촬영용 복사본에서 먼저 시험하고 고객 납품 환경에는 검증 전 적용하지 않는다.",
        "limit": "11월 17일 공식 공지를 재조사한 자료이며 원래 브리핑 전체 원문은 아니다."
      }
    ],
    "note": "기존 브리핑 기록과 2026-12-03 공식 자료 재조사를 결합했습니다. 항목별 확인 한계를 참조하세요. 전체 원문 복원은 아닙니다."
  },
  {
    "date": "2026-11-30",
    "title": "Blender 리깅·표정 안정성 및 Unity FBX 업데이트",
    "tags": [
      "Blender",
      "Unity",
      "워크플로"
    ],
    "status": "원문 확보",
    "items": [
      {
        "title": "Blender 5.2.5 LTS 출시 — 리깅·표정 작업 충돌 수정",
        "change": "11월 24일 출시. 액션 제약이 있는 본을 대칭 복제할 때 발생하던 충돌, Shape Key Editor와 Pose Marker 조합의 충돌 등 애니메이션·리깅 관련 문제가 수정됐습니다.",
        "why": "좌우 본 대칭과 표정 Shape Key는 아바타 제작에서 자주 쓰므로, 해당 증상을 겪었다면 작업 안정성이 직접 개선됩니다.",
        "action": "기존 프로젝트를 복제한 뒤 5.2.5에서 본 대칭, 표정 키, FBX·VRM 재출력을 시험하세요. 기존 브리핑은 VRM Add-on 4.10.5의 Blender 5.3까지 지원도 언급했습니다.",
        "sources": [
          {
            "label": "Blender 5.2 LTS 공식 변경 내역 · 2026-11-24",
            "url": "https://www.blender.org/releases/5-2/"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "기존 기록 보존. 추가 실무 항목은 일반 권고이며 릴리스 자체의 확인된 사실과 구분됩니다."
      },
      {
        "title": "Unity 6000.6.11f1 출시 — FBX 계열 패키지 갱신",
        "change": "11월 26일 출시되며 FBX Exporter 5.1.7, Autodesk FBX 5.1.5, Alembic 2.5.0으로 갱신됐습니다. FBX Exporter는 Unity 6.0 이상을 요구하며, 새 SDK에는 보안 취약점 수정이 포함됐습니다.",
        "why": "Unity에서 FBX를 다시 내보내거나 Alembic으로 표정·의상 시뮬레이션을 전달하는 작업에는 관련이 있습니다. 일반적인 Blender→Unity→VRM 제작에는 당장 이전할 이유가 크지 않습니다.",
        "action": "Unity 6.6 기반 포트폴리오 프로젝트에서만 복사본으로 FBX 왕복, BlendShape, 휴머노이드 본 매핑을 검사하세요. 납품 중인 Unity 2022.3·UniVRM 프로젝트의 버전은 유지하는 편이 안전합니다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트 · 2026-11-26",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.11f1"
          }
        ],
        "priority": "보통",
        "scope": "해당 버전 또는 기능을 사용하는 프로젝트에 한정. 실제 고객 환경의 버전과 지원 범위를 별도로 확인해야 합니다.",
        "business": "납품 계약에 명시된 실행 환경에서 동일한 결과가 나오는지 검수하고, 변경 전후의 파일 및 테스트 기록을 보관하세요.",
        "decision": "진행 중인 프로젝트는 기존 버전을 유지하고 복사본에서 검증한 뒤 적용하세요.",
        "limit": "기존 기록 보존. 추가 실무 항목은 일반 권고이며 릴리스 자체의 확인된 사실과 구분됩니다."
      }
    ],
    "note": "기존 브리핑에서는 UniVRM·VRM Add-on·lilToon·Warudo·MELIGO/NiloToon 신규 정식 릴리스나 상업 라이선스 변경 및 국내 플랫폼 수요 변화를 뒷받침할 근거를 확인하지 못했다고 기록했습니다. 과거 답변을 보존한 것이며 현재 재검증한 정보는 아닙니다."
  },
  {
    "date": "2026-12-03",
    "status": "시험 발행",
    "edition": "test",
    "title": "3D 버튜버 제작 주간 브리핑 | AGF 무대·굿즈 납품, Avatar Live 4.0 셰이더 검수, 캐릭터 사용 허가 | 2026-12-03",
    "tags": [
      "행사 및 업계 뉴스",
      "제작 툴",
      "셰이더",
      "VRM",
      "워크플로",
      "방송 환경",
      "라이선스",
      "저작권",
      "계약",
      "견적",
      "납품",
      "프리랜서 실무"
    ],
    "items": [
      {
        "title": "SOOP, AGF 현장 프로그램 공개…무대·뮤직비디오·인쇄물이 한 부스에",
        "change": "2026-11-30 SOOP이 부스 구성을 공개했고, 2026-12-02 팬미팅·사인회와 캐럴 앨범 ‘SOOP VIRTUALLY’ 뮤직비디오 현장 최초 공개를 발표했다. 개최일은 발표일과 다른 2026-12-04~12-06이며, 장소는 고양 킨텍스다. ([yna.co.kr](https://www.yna.co.kr/view/AKR20261130036500017?section=industry%2Fgame&utm_source=openai))",
        "why": "한 캐릭터가 무대 화면, 뮤직비디오, 포토카드와 네컷사진 프레임에 쓰이는 사례다. ‘행사용 아바타 1종’이라는 견적만으로는 어느 매체의 결과물까지 납품하는지 알기 어렵다. ([gamechosun.co.kr](https://www.gamechosun.co.kr/webzine/article/view.php?from=articlelist&no=228425))",
        "action": "① 의뢰인에게 생방송·현장 상영·다시보기·인쇄 판매 중 사용할 매체를 표시해 달라고 한다. ② 무대용 표정 테스트, 영상용 렌더, 인쇄용 정지화상을 별도 납품 항목으로 적는다. ③ 매체별 해상도와 사용 기간, 최종 승인자를 정한 뒤 견적을 확정한다.",
        "scope": "오프라인 팬미팅, 버추얼 공연 영상, 캐릭터 굿즈를 함께 맡는 제작자",
        "business": "방송용 모델 제작비와 영상 렌더·인쇄 데이터 제작비를 분리할 수 있는 사례다. SOOP이 공개 모집이나 신규 발주를 발표한 것은 아니다.",
        "decision": "이번 주 행사 납품이 있다면 무대 리허설 파일과 인쇄 승인본을 먼저 구분한다. 일반 방송용 모델 의뢰에 굿즈 이용권을 자동으로 포함하지 않는다.",
        "limit": "확인한 발표에는 제작사별 예산, 외주 단가, 개별 무대 시각이 없다. 이 행사 하나로 시장 수요 증가를 판단할 수 없다. ([gamechosun.co.kr](https://www.gamechosun.co.kr/webzine/article/view.php?from=articlelist&no=228425))",
        "priority": "높음",
        "category": "행사 및 업계 뉴스",
        "sources": [
          {
            "label": "SOOP 제공 자료·게임조선 — 현장 프로그램 발표, 2026-12-02",
            "url": "https://www.gamechosun.co.kr/webzine/article/view.php?from=articlelist&no=228425"
          },
          {
            "label": "연합뉴스 — SOOP 부스 구성 공개, 2026-11-30",
            "url": "https://www.yna.co.kr/view/AKR20261130036500017?section=industry%2Fgame"
          },
          {
            "label": "SOOP AGF 공식 방송국 — 2026-12-03 확인",
            "url": "https://www.sooplive.com/station/agf"
          }
        ]
      },
      {
        "title": "Avatar Live 4.0, URP와 추가 아바타 형식 지원…NiloToon 외형은 별도 검수",
        "change": "2026-11-30 v3.0.0에서 .warudo 불러오기를 추가했다. 2026-12-01 v4.0.0은 .meligo·.vsfavatar, Built-in과 URP 양쪽의 내장 lilToon 2.4.1, ARKit 표정 52채널 테스트를 지원한다. 발행 당일인 2026-12-03 v4.0.1에서는 브라우저에서 다른 장면을 열 때 저장하지 않은 편집을 기본적으로 버리지 않도록 수정했다. ([zzubi-works.github.io](https://zzubi-works.github.io/avatar-live/en/updates.html))",
        "why": "파일이 열린다는 것과 원래 방송 앱과 같은 얼굴이 나온다는 것은 다르다. 제작자 설명에 따르면 URP의 NiloToon 호환 셰이더는 독립 구현이며, 상용 NiloToon Pro와 외형·특수 파라미터가 다를 수 있다. ([zzubi-works.github.io](https://zzubi-works.github.io/avatar-live/en/updates.html))",
        "action": "① 의뢰인이 실제로 쓸 앱 버전과 렌더 파이프라인을 기록한다. ② 복제한 장면에서 같은 조명·카메라로 얼굴 그림자, 앞머리 투명도, 외곽선을 비교한다. ③ 52채널 테스트에서 눈깜박임·입꼬리·좌우 비대칭을 확인하고 차이가 나는 항목을 검수 영상에 남긴다.",
        "scope": "Warudo·MELIGO·VRM 모델을 Avatar Live에서도 쓰려는 의뢰, lilToon·NiloToon 계열 셰이딩 및 표정 납품",
        "business": "기존 파일 전달과 새 앱에서의 머티리얼·표정 보정을 서로 다른 작업으로 견적 낼 근거가 된다.",
        "decision": "Avatar Live가 납품 대상일 때만 교차 검수를 추가한다. 호환 셰이더 지원을 상용 NiloToon Pro 파일의 양도·재배포 허가로 해석하지 않는다.",
        "limit": "Avatar Live 제작자의 릴리스 기록을 확인했다. Warudo·MELIGO·NiloToon 본체의 업데이트가 아니며, 고객 모델로 화질·물리·프레임을 실측하지 않았다.",
        "priority": "높음",
        "category": "제작 툴",
        "sources": [
          {
            "label": "Avatar Live 제작자 공식 업데이트 기록 — v3.0.0 2026-11-30, v4.0.0 2026-12-01, v4.0.1 2026-12-03",
            "url": "https://zzubi-works.github.io/avatar-live/en/updates.html"
          }
        ]
      },
      {
        "title": "ZAN-SHIN, 캐릭터 상업 이용 접수 시작…외주 제작비도 구분 기준에 포함",
        "change": "2026-12-01 일본 권리사 ZAN-SHIN이 캐릭터 상업 이용 지침을 제정하고 구분 B 신고와 C 허가 신청을 받기 시작했다. 지침 적용일은 2027-01-01이다. 2026-12-31까지 권리사와 개별 합의한 이용은 그 합의가 우선한다. ([zan-shin.net](https://zan-shin.net/guidelines/commercial/?utm_source=openai))",
        "why": "개인·동인 서클의 해당 유상 배포에서는 판매 대금뿐 아니라 그해 외주 제작자에게 지급한 제작비도 권리사가 정한 연간 금액 계산에 들어간다. 일반적인 세무상 매출이나 모델러의 커미션 단가를 뜻하지 않는다. ([zan-shin.net](https://zan-shin.net/guidelines/))",
        "action": "① 견적 전에 대상 캐릭터와 의뢰인이 개인인지 법인인지 확인한다. ② 개인의 유상 배포라면 예상 판매액과 외주 제작비를 함께 적고 권리사 표에서 구분을 확인한다. ③ 공식 3D 모델을 쓴다면 모델별 약관을 별도 보관하고, 필요한 신고 접수번호나 계약 확인 후 납품한다.",
        "scope": "ZAN-SHIN 보유 캐릭터의 2차 창작, 상품화, 공식 3D 모델을 사용하는 의뢰에 한정",
        "business": "해당 개인·서클의 유상 배포는 연간 기준액이 20만 엔(JPY) 초과~100만 엔 이하이면 원칙적으로 B 신고 대상이다. 법인 이용이나 광고 등은 금액과 별개로 C 검토 대상이어서 견적 단계에서 허가 일정을 잡아야 한다. ([zan-shin.net](https://zan-shin.net/guidelines/))",
        "decision": "2027년 공개·판매 의뢰부터 우선 확인한다. 공식 3D 모델은 모델별 약관이 우선하며, CUL처럼 사용 건마다 사전 문의가 필요한 예외도 있다. ([zan-shin.net](https://zan-shin.net/guidelines/?utm_source=openai))",
        "limit": "일본 권리사 한 곳의 지침이다. 한국 저작권법·세법의 변경도, 다른 BOOTH 에셋이나 오리지널 버튜버에 공통으로 적용되는 기준도 아니다.",
        "priority": "보통",
        "category": "라이선스",
        "sources": [
          {
            "label": "ZAN-SHIN 공식 상업 이용 지침 — 제정·접수 2026-12-01",
            "url": "https://zan-shin.net/guidelines/commercial/"
          },
          {
            "label": "ZAN-SHIN 캐릭터 이용 가이드 — 2026-12-01 제정판",
            "url": "https://zan-shin.net/guidelines/"
          },
          {
            "label": "ZAN-SHIN 구분 B 신고서 — 2026-12-01판",
            "url": "https://zan-shin.net/guidelines/forms/zan-shin_form-B.pdf#page=2"
          }
        ]
      }
    ],
    "note": "수동 시험 발행 (정규 주간 발행과 별도). 발행 2026-12-03, 한국 시간 기준. 기본 조사 기간은 11월 26일~12월 2일이며, 12월 3일 공개분은 Avatar Live 항목에 따로 표시했다. Unity 6000.6.11f1은 11월 26일 정식 릴리스지만 직전 호와 중복되어 제외했다. Blender Studio 리깅 강좌 역시 11월 26일 소개 영상과 달리 강좌 자체는 11월 7일 공개됐다. ([unity.com](https://unity.com/releases/editor/whats-new/6000.6.11f1?utm_source=openai)) 커미션 가격·견적·납품 조건은 판매자 페이지까지 확인했으나 게시일이나 기간 내 가격 변경을 검증하지 못해 숫자를 싣지 않았다. SOOP·치지직 모집, 계약·사업 운영, 국내 저작권·세금, 에셋 약관도 검색했지만 기간 내 변경과 3D 제작자 적용 조건을 함께 확인하지 못한 자료는 제외했다. 이는 발주나 제도 변경이 없었다는 뜻이 아니다. ([vcraft.gg](https://www.vcraft.gg/commissions/603)) 일정은 12월 31일까지 검색했다. 아래 시각은 모두 KST이며, ‘커뮤니티 참고’는 일정표에 적힌 예정이지 실제 진행 확인이 아니다. 특히 ‘SOOP 플랫폼 데뷔’는 해당 스트리머의 생애 첫 방송이나 새 3D 모델 공개를 뜻하지 않는다. ([vdebut.live](https://vdebut.live/))"
  },
  {
    "date": "2026-12-07",
    "status": "신규 발행",
    "edition": "regular",
    "title": "3D 버튜버 제작 주간 브리핑 | 아바타에 포함해 납품할 수 있는 에셋, Unity 재질 수정, AGF 팬미팅 | 2026-12-07",
    "tags": [
      "Blender",
      "Unity",
      "셰이더",
      "워크플로",
      "라이선스",
      "견적",
      "납품",
      "행사 및 업계 뉴스"
    ],
    "items": [
      {
        "title": "BOOTH 신규 에셋 2종 비교: 상업 촬영 허용과 아바타 파일 납품 허용은 다르다",
        "change": "2026-12-01 공개된 Macho000의 카페 소품 v1.0.0은 상업 사진·영상 사용과 개조를 허용하지만, 소품 데이터가 들어간 아바타·월드의 판매와 배포는 금지한다. 반면 2026-12-03 공개된 ルミノート의 lilToon 눈 데칼·MatCap 키트 v1.0은 판매·배포할 모델이나 재질에 텍스처를 포함하는 것을 허용한다. 텍스처 자체의 재배포는 수정본도 금지한다. ([booth.pm](https://booth.pm/ja/items/9271643))",
        "why": "같은 캐릭터라도 의뢰인에게 렌더 이미지 한 장을 건네는 작업과 편집 가능한 Unity 프로젝트를 건네는 작업은 다르다. 견적 전에 정할 것은 ‘상업용인가’뿐 아니라 ‘어떤 파일이 의뢰인에게 넘어가는가’다.",
        "action": "① 견적서에서 렌더 이미지, 완성 아바타, 편집 원본을 별도 납품물로 나눈다. ② 카페 소품을 쓴다면 고객용 패키지에서 소품 데이터를 빼고 누락된 참조를 검사한다. ③ 눈 데칼 키트는 허용된 모델·재질 구성으로만 포함하고, 원본 PNG 묶음은 전달하지 않는다.",
        "scope": "BOOTH 에셋을 조합해 촬영용 이미지나 편집 가능한 아바타를 납품하는 제작자.",
        "business": "원본까지 요청받은 뒤 소품을 다시 만드는 일을 피하려면, 대체 소품 제작비를 계약 전에 별도 옵션으로 제시할 수 있다.",
        "decision": "렌더 전용이면 카페 소품을 검토할 수 있다. 소품이 포함된 모델 파일까지 납품해야 한다면 다른 에셋을 고르거나 제작자에게 별도 허가를 받는다.",
        "limit": "두 상품의 초판 조건 비교다. BOOTH 공통 정책이나 한국 저작권법의 변경이 아니며, 실제 납품 전에는 구매본에 동봉된 약관 전문도 확인해야 한다.",
        "priority": "높음",
        "category": "라이선스",
        "sources": [
          {
            "label": "Macho000 · BOOTH 카페 소품 v1.0.0 이용조건 및 공개 이력 · 2026-12-01",
            "url": "https://booth.pm/ja/items/9271643"
          },
          {
            "label": "ルミノート · BOOTH lilToon 텍스처 키트 v1.0 이용조건 및 공개 이력 · 2026-12-03",
            "url": "https://booth.pm/en/items/9282771"
          }
        ]
      },
      {
        "title": "Unity 6000.6.12f1: 부모 재질에서 되돌린 설정이 자식 재질에 남던 오류 수정",
        "change": "2026-12-03 Unity가 6000.6.12f1을 공개했다. 부모 Material Variant에서 셰이더 키워드 속성 변경을 실행 취소한 뒤에도 자식 Variant에 해당 키워드가 켜져 있던 오류(UUM-161506)를 수정했다. ([unity.com](https://unity.com/releases/editor/whats-new/6000.6.12f1))",
        "why": "의상 색상이나 재질 옵션을 부모·자식 Variant로 관리한다면, 부모 설정을 되돌렸는데 특정 의상만 다르게 보이는 원인을 좁힐 수 있다.",
        "action": "① 해당 증상이 있는 Unity 6.6 프로젝트를 복제한다. ② 복제본을 6000.6.12f1로 열고 부모 키워드를 변경한 뒤 실행 취소해 자식 재질의 상태와 화면을 비교한다. ③ 의뢰인의 실행 환경에서도 결과가 같을 때만 납품 버전을 변경한다.",
        "scope": "Unity 6.6에서 Material Variant를 상속해 쓰는 프로젝트. VRChat SDK 3.10.6은 Unity 2022.3을 사용하며 Unity 6으로 올리지 말라고 명시한다. ([creators.vrchat.com](https://creators.vrchat.com/releases/?utm_source=openai))",
        "business": "여러 벌의 의상을 납품할 때 특정 재질만 어긋난다면, 텍스처를 다시 그리기 전에 확인할 항목이다.",
        "decision": "Unity 6.6에서 증상이 있는 작업에 선별 적용한다. 이 수정 때문에 VRChat 납품 프로젝트의 에디터를 올리지는 않는다.",
        "limit": "공식 수정 범위는 자식 Variant의 키워드 상태다. lilToon·NiloToon 자체의 수정이나 특정 방송 앱과의 호환성 개선을 뜻하지 않는다.",
        "priority": "보통",
        "category": "Unity",
        "sources": [
          {
            "label": "Unity · 6000.6.12f1 공식 릴리스 노트 · 2026-12-03",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.12f1"
          },
          {
            "label": "VRChat Creation · SDK 3.10.6 에디터 버전 주의사항 · 2026-10-30",
            "url": "https://creators.vrchat.com/releases/"
          }
        ]
      },
      {
        "title": "Blender to VRChat Material 0.9.382: 투명 재질이 Unity에서 하얗게 뜨던 문제 수정",
        "change": "2026-12-05 제작자 kamo鴨이 0.9.380에서 Unity용 Node Graph 창을 추가했다. 같은 날 0.9.382에서는 특정 양면 투명 재질의 안쪽 면이 보이지 않던 문제와, Blender에서 노드를 추가·삭제해 다시 내보낼 때 다른 노드의 색이나 값이 남던 문제를 수정했다. ([jinxxy.com](https://jinxxy.com/kamo222/YGeaH))",
        "why": "반투명 베일이나 의상 장식이 Blender에서는 정상인데 Unity에서만 뿌옇게 보인다면, 텍스처를 수정하기 전에 변환 과정부터 점검할 근거가 생겼다.",
        "action": "① 원본을 복제하고 문제가 있는 투명 재질 하나만 고른다. ② 재출력 후 색이 어긋났던 재질은 제작자 안내대로 Unity의 Material 메뉴에서 Reset한 뒤 다시 내보낸다. ③ 같은 조명과 각도에서 앞면·안쪽 면을 비교하고 PC VRChat에서 최종 확인한다.",
        "scope": "이 애드온으로 Blender 재질을 Unity 2022.3의 PC VRChat용 커스텀 셰이더로 변환하는 작업. Unity 6과 Quest·Android 단독 실행은 지원하지 않는다. ([jinxxy.com](https://jinxxy.com/kamo222/YGeaH))",
        "business": "제작자는 출력한 셰이더·재질과 이를 사용한 아바타의 판매를 허용하지만, 도구 자체의 재배포는 금지한다. 의뢰인에게 프로젝트를 넘길 때 변환 도구와 출력물을 구분할 필요가 있다. ([jinxxy.com](https://jinxxy.com/kamo222/YGeaH))",
        "decision": "PC VRChat 전용 의뢰에서 샘플 재질로 먼저 검토한다. VRM이나 Warudo에서도 같은 외형이 나온다고 약속하지 않는다.",
        "limit": "프리릴리스다. 제작자의 PC VRChat 확인은 육안 비교이며, 유리·머리카락 등 일부 재질은 근사 변환이라 Blender와 다르게 보일 수 있다. ([jinxxy.com](https://jinxxy.com/kamo222/YGeaH))",
        "priority": "보통",
        "category": "셰이더",
        "sources": [
          {
            "label": "kamo鴨 · Jinxxy 제작자 변경 이력 및 이용조건, 0.9.380·0.9.382 · 2026-12-05",
            "url": "https://jinxxy.com/kamo222/YGeaH"
          }
        ]
      },
      {
        "title": "AGF 2026: 버추얼 팬미팅 개최, 현장 촬영·포토카드까지 활용",
        "change": "개최일은 2026-12-04~12-06, 장소는 킨텍스 제1전시장이다. 현장 프로그램 안내일은 별개다. 망구랑은 12-04 제작자 공지에서 SOOP 부스의 포토이즘 촬영과 포토카드 증정을 안내했다. 끠끼는 12-05 첫 팬미팅을 마친 뒤 당일 후기 방송을 남겼다. ([agfkorea.com](https://www.agfkorea.com/event?idx=1))",
        "why": "팬미팅 의뢰에서 필요한 결과물이 실시간 아바타 한 벌에 그치지 않을 수 있음을 보여준다. 특히 현장 사진 프레임과 증정용 카드는 화면 비율과 승인 주체를 따로 확인할 만한 용도다.",
        "action": "① 다음 행사 문의에서 실시간 출연, 사진 프레임, 인쇄물 중 필요한 용도를 먼저 묻는다. ② 용도별 규격과 최종 승인자를 받아 견적서에 적는다. ③ 행사 종료 후 프레임 재사용과 포트폴리오 공개가 가능한지 각각 서면으로 확인한다.",
        "scope": "국내 버추얼 스트리머의 오프라인 팬 행사에 모델 또는 캐릭터 이미지를 공급하는 제작자.",
        "business": "방송 모델 제작비와 행사 이미지 제작비를 분리해 제안할 근거가 되는 사례다. 종료된 행사이므로 신규 모집 건으로 취급하지 않는다.",
        "decision": "차기 행사 견적의 질문 목록에 반영한다. 이번 사례만으로 기본 단가를 바꾸거나 시장 수요가 늘었다고 판단하지 않는다.",
        "limit": "개최와 제작자 공지는 확인했지만, 촬영·인쇄물에 실제 3D 렌더를 썼는지, 외주를 발주했는지, 계약 금액이 얼마인지는 공개 자료로 확인되지 않았다.",
        "priority": "보통",
        "category": "행사 및 업계 뉴스",
        "sources": [
          {
            "label": "AGF 2026 조직위원회 · 공식 행사 개요 · 개최 2026-12-04~12-06, 게시일 미표기",
            "url": "https://www.agfkorea.com/event?idx=1"
          },
          {
            "label": "망구랑 · SOOP 팬미팅 현장 프로그램 공지 · 2026-12-04",
            "url": "https://www.sooplive.com/station/nmangoquince/post/214432557"
          },
          {
            "label": "끠끼 · SOOP 본인 채널 ‘인생 첫 팬미팅 후기’ · 방송일 2026-12-05",
            "url": "https://www.sooplive.com/station/rmlrl771/vod"
          }
        ]
      }
    ],
    "note": "정규 발행 조사 범위는 2026-11-30 00:00 이상~2026-12-07 00:00 미만(한국 시간)이다. 12월 7일 당일 공개분은 제외했다. 국내 커미션 가격·견적·납품, SOOP·치지직 발주와 모집, 계약·저작권·세무·사업 운영, 에셋 약관, 모델링·리깅 학습 자료도 검색했다. 국내 커미션 목록에서는 게시일·옵션·가격을 함께 검증할 수 있는 기간 내 변경 사례를 확보하지 못해 단가를 싣지 않았다. 그 밖에 원문으로 확인하지 못한 분야도 ‘변경 없음’으로 단정하지 않는다. ([vcraft.gg](https://www.vcraft.gg/commissions/search?sort=WEEKLY&utm_source=openai))"
  },
  {
    "date": "2026-12-14",
    "status": "신규 발행",
    "edition": "regular",
    "title": "3D 버튜버 제작 주간 브리핑 | Blender 5.3.1, VRChat 에셋 납품 조건, 스텔라이브 연말 공연 | 2026-12-14",
    "tags": [
      "Blender",
      "Unity",
      "워크플로",
      "라이선스",
      "계약",
      "견적",
      "납품",
      "디자인",
      "학습 자료",
      "행사 및 업계 뉴스"
    ],
    "items": [
      {
        "title": "Blender 5.3.1, 5.3.0의 오류 67건 수정",
        "change": "2026-12-08 Blender 팀이 5.3.1을 배포했다. 새 기능 없이 5.3.0의 오류 67건을 수정한 버전이다. 여러 비정상 종료 문제를 해결해 개발팀은 5.3.0 사용자에게 업데이트를 권고했다. ([store.steampowered.com](https://store.steampowered.com/oldnews/?appgroupname=Blender&appids=365670&feed=steam_community_announcements&l=koreana))",
        "why": "이미 5.3.0으로 작업 중이라면 제작 환경 전체를 바꾸지 않고 안정성 개선을 검토할 수 있다. 납품 판단의 기준은 수정 건수보다 기존 모델이 같은 표정과 포즈로 출력되는지다.",
        "action": "① 납품 예정인 .blend 파일과 기존 출력물을 보관한다. ② 복사본을 5.3.1에서 열어 대표 표정·전신 포즈를 적용한 뒤 평소 납품 형식으로 내보낸다. ③ 대상 앱에서 기존 출력물과 비교해 차이가 없으면 작업 버전을 갱신한다.",
        "scope": "Blender 5.3.0으로 모델링·리깅하거나 .blend 원본을 납품하는 제작자.",
        "business": "기존 견적에 새 기능을 추가할 사안은 아니다. 공동 편집이나 원본 인계가 있는 건은 제작자와 의뢰인이 사용할 버전을 납품 메모에 맞춰 적는 편이 좋다.",
        "decision": "5.3.0 사용자는 우선 검증한다. 다른 버전으로 계약한 프로젝트까지 일괄 전환하지 않는다.",
        "limit": "Blender 팀의 배포 공지는 확인했으나 상세 수정 목록 원문은 열람하지 못했다. 특정 리깅 오류나 VRM 내보내기 문제가 해결됐다고 단정하지 않는다.",
        "priority": "높음",
        "category": "Blender",
        "sources": [
          {
            "label": "Blender 팀 공식 Steam 배포 공지 · 2026-12-08",
            "url": "https://store.steampowered.com/oldnews/?appgroupname=Blender&appids=365670&feed=steam_community_announcements&l=koreana"
          }
        ]
      },
      {
        "title": "VRChat 변신 에셋: 유상 제작은 허용하지만 에셋을 넣은 원본 납품은 금지",
        "change": "2026-12-11 제작자 といにゃらす가 VRChat용 ‘推し活変身ギミック’ v0.3.0을 출시하고 이용약관을 게시했다. 구매자가 자신의 유상 제작물에 사용하거나 수익 방송에 노출하는 것은 허용한다. 반면 제품을 포함한 unitypackage나 아바타 데이터 일체를 배포·판매하는 것은 금지한다. ([booth.pm](https://booth.pm/ko/items/9264781))",
        "why": "이 제품에서는 ‘돈을 받고 설치할 수 있는가’와 ‘설치된 프로젝트를 의뢰인에게 넘길 수 있는가’의 답이 다르다. 원본 인계가 필수인 계약이라면 제작 전에 구분해야 한다.",
        "action": "① 견적서에서 기믹 설정 작업과 Unity 원본 인계를 별도 항목으로 적는다. ② 사용할 사진의 권리자와 이용 허락을 확인한다. ③ 원본 인계가 필수라면 판매자에게 허용 방식을 서면 확인하고, 확인되지 않으면 다른 에셋을 제안한다.",
        "scope": "해당 제품을 쓰는 PC용 VRChat 아바타. 제작자가 명시한 환경은 Unity 2022.3 계열, VRChat Avatars SDK, Modular Avatar, lilToon이다. ([booth.pm](https://booth.pm/ko/items/9264781))",
        "business": "‘상업 이용 가능’만 보고 프로젝트 일체를 납품물로 약속하지 않는 것이 핵심이다. 양측이 각각 구매하면 파일 전달도 허용된다고 가정하지 않는다.",
        "decision": "영상·방송에 사용하는 의뢰와 편집 가능한 원본을 인계하는 의뢰를 구분해 수주한다.",
        "limit": "판매자 한 곳의 제품 약관이다. BOOTH 전체 정책, lilToon 라이선스 또는 한국 저작권법의 변경이 아니다.",
        "priority": "높음",
        "category": "라이선스",
        "sources": [
          {
            "label": "といにゃらす BOOTH 제품 설명·변경 이력·이용약관 · 2026-12-11",
            "url": "https://booth.pm/ko/items/9264781"
          }
        ]
      },
      {
        "title": "Unity 6.7 LTS 출시: 방송 프로젝트 이전 전에 스크립트 의존성 점검",
        "change": "2026-12-09 Unity가 6.7 LTS(6000.7.0f1)를 출시했다. Project Auditor에 Mono 고유 동작에 의존하는 코드를 표시하는 화면이 추가됐다. Unity 7의 CoreCLR 환경으로 옮기기 전에 수정할 부분을 찾는 기능이다. ([unity.com](https://unity.com/blog/unity-6.7-lts-is-now-available))",
        "why": "자체 표정 제어나 방송 연동 스크립트까지 유지보수하는 제작자는 엔진 이전 견적을 내기 전에 점검할 코드 목록을 만들 수 있다. 단순 모델 납품과는 영향 범위가 다르다.",
        "action": "① 의뢰인의 에디터·방송 SDK·셰이더 버전을 기록한다. ② Unity 6 기반 프로젝트의 복사본에서 Project Auditor를 실행한다. ③ 표시된 스크립트와 실제 표정·재질·빌드 테스트 결과를 나눠 이전 견적에 반영한다.",
        "scope": "Unity 6 프로젝트 원본이나 커스텀 스크립트를 인계·유지보수하는 제작자.",
        "business": "납품 후 엔진 버전까지 올려주는 계약이라면 코드 수정과 방송 환경 재검수를 별도 작업으로 산정할 근거가 된다.",
        "decision": "자체 Unity 6 프로젝트는 시험한다. 발주처가 에디터나 SDK 버전을 지정한 건은 기존 버전으로 납품한다.",
        "limit": "Project Auditor 결과는 호환성 인증이 아니다. 이번 Unity 발표만으로 Warudo·UniVRM·lilToon·NiloToon의 6.7 지원 여부를 판단할 수 없다.",
        "priority": "보통",
        "category": "Unity",
        "sources": [
          {
            "label": "Unity 공식 6.7 LTS 출시 발표 · 2026-12-09",
            "url": "https://unity.com/blog/unity-6.7-lts-is-now-available"
          },
          {
            "label": "Unity 6000.7.0f1 공식 릴리스 노트 · 2026-12-09",
            "url": "https://unity.com/cn/releases/editor/whats-new/6000.7.0f1"
          }
        ]
      },
      {
        "title": "스텔라이브, 12월 20일 치지직 크리스마스 콘서트 안내",
        "change": "공연 안내 공개는 2026-12-13, 개최 예정은 2026-12-20 19:00(KST)이다. 스텔라이브는 ‘OUR LITTLE CHRISTMAS’를 공식 치지직 채널에서 진행한다고 밝혔다. ([stellive.me](https://stellive.me/news/17270?utm_source=openai))",
        "why": "국내 방송용 아바타 제작자가 실제 공연 화면을 기준으로 검수 장면을 설계할 기회다. 클로즈업에서 읽히는 표정과 전신 화면에서 읽히는 의상 실루엣을 구분해 볼 만하다.",
        "action": "① 관찰할 항목을 얼굴 클로즈업의 눈·입 가독성과 전신 화면의 의상 윤곽으로 정한다. ② 공연 시청 후 실제로 확인한 장면만 타임코드로 기록한다. ③ 자기 모델을 비슷한 카메라 거리에서 촬영해 납품용 검수컷을 만든다.",
        "scope": "치지직 공연·음악 방송용 모델, 의상, 표정을 제안하는 제작자.",
        "business": "공연형 의뢰에는 얼굴과 전신을 각각 어느 화면 크기에서 검수할지 제안할 수 있다. 이 공지는 아바타 제작자 모집 공고가 아니다.",
        "decision": "수주 기회로 집계하지 않고 공연용 포트폴리오와 검수 기준을 위한 관찰 사례로 활용한다.",
        "limit": "조사 마감 기준으로 공연 전이다. 실제 연출, 사용 모델·엔진, 외주 여부는 확인되지 않았다.",
        "priority": "보통",
        "category": "행사 및 업계 뉴스",
        "sources": [
          {
            "label": "스텔라이브 공식 홈페이지 공연 안내 · 2026-12-13",
            "url": "https://stellive.me/news/17270"
          },
          {
            "label": "스텔라이브 공식 YouTube 공연 안내 영상 · 2026-12-13",
            "url": "https://www.youtube.com/watch?v=AOxrVs39eRc"
          }
        ]
      },
      {
        "title": "3D 모델러에게 넘기는 삼면도: 도스파라 온라인 강좌",
        "change": "발표는 2026-11-20, 개최 예정은 2026-12-14 20:00~21:00(KST), 이후 21:30까지 질의응답이다. 도스파라와 강사 시토 유카리(紫桃ゆかり)는 버튜버 캐릭터의 머리·의상·장식 형태를 정면·측면·후면으로 전달하는 온라인 강좌를 예고했다. 발행일 당일 발표가 아닌 임박 행사로 포함했다. ([410studio.co.jp](https://www.410studio.co.jp/news/dospara-three-view-seminar-2026))",
        "why": "정면 일러스트만 받은 의뢰에서 뒤쪽 머리 길이와 장식 부착 위치를 누가 결정할지 정하는 데 바로 쓸 수 있는 주제다.",
        "action": "① 진행 중인 의뢰의 정면도에서 측면·후면만 보고 결정할 수 있는 부위를 표시한다. ② 뒷머리 끝선, 장식 고정점, 의상 겹침 순서를 의뢰인에게 한 장으로 확인받는다. ③ 다음 견적부터 삼면도 신규 제작과 기존 도안 보완을 구분한다.",
        "scope": "캐릭터 디자인과 3D 모델링을 나누어 발주하거나 정면 일러스트만으로 모델링 견적을 내는 작업.",
        "business": "보이지 않는 부분의 디자인이 모델링 기본료에 포함되는지 계약 전에 정하면 수정 범위를 설명하기 쉽다.",
        "decision": "삼면도 인계 절차가 필요한 제작자에게 적합하다. 직접 수강하려면 도스파라 회원 및 크리에이티브 프로그램 참여 조건을 먼저 확인한다. ([value-press.com](https://www.value-press.com/pressrelease/384716))",
        "limit": "사전 공지에 근거했다. 발행 시점의 잔여 좌석, 다시보기, 한국어 자막 제공 여부는 확인하지 못했다.",
        "priority": "참고",
        "category": "행사 및 업계 뉴스",
        "sources": [
          {
            "label": "410STUDIO 강사 공식 공지 · 2026-11-20",
            "url": "https://www.410studio.co.jp/news/dospara-three-view-seminar-2026"
          },
          {
            "label": "도스파라·서드웨이브 주최사 보도자료 · 2026-11-20",
            "url": "https://www.value-press.com/pressrelease/384716"
          }
        ]
      }
    ],
    "note": "정규 발행 기준은 2026-12-07 00:00 이상~2026-12-14 00:00 미만(KST)이다. 12월 14일 신규 발표는 포함하지 않았다. 커미션 가격·수요, SOOP·치지직 아바타 발주, 계약·견적·납품, 저작권·에셋 약관, 사업 운영·세금, 학습 자료도 검색했다. 국내 커미션 가격은 기간 내 게시일과 옵션을 함께 검증한 변경 사례를 확보하지 못해 금액을 싣지 않았다. 신규 발주나 국내 법률·세금 변경도 이번 조사에서 검증되지 않았으며, 이는 공고나 변경이 없었다는 뜻이 아니다. 지난 호에서 다룬 AGF 일정은 반복하지 않았다."
  },
  {
    "date": "2026-12-21",
    "status": "신규 발행",
    "edition": "regular",
    "title": "3D 버튜버 제작 주간 브리핑 | Blender LTS 리깅 수정, Unity 납품 빌드 검수, 공연·굿즈 견적 분리 | 2026-12-21",
    "tags": [
      "Blender",
      "Unity",
      "워크플로",
      "납품",
      "견적",
      "계약",
      "학습 자료",
      "행사 및 업계 뉴스"
    ],
    "items": [
      {
        "title": "Blender 5.2.6·4.5.18 LTS: 리깅 파일과 키프레임 편집 오류 수정",
        "change": "2026-12-15 Blender 팀이 두 LTS 패치를 배포했다. 5.2.6은 본 컬렉션 계층이 잘못된 .blend 파일에서 발생하던 충돌을 수정하고 모션 경로의 현재 프레임 미리보기를 복구했다. 4.5.18은 액션 편집기에서 키프레임을 이동할 때 스냅 전환(Shift+Tab)이 무시되던 문제를 고쳤다. ([store.steampowered.com](https://store.steampowered.com/oldnews/?appgroupname=Blender&appids=365670&feed=steam_community_announcements&l=koreana))",
        "why": "5.2 작업자는 리깅 원본을 다시 열어 포즈를 검수할 때, 4.5 작업자는 표정이나 제스처 키를 지정 프레임에 맞출 때 직접 확인할 수 있는 수정이다.",
        "action": "① 납품 예정 .blend와 연결 에셋을 복제한다. ② 5.2 작업은 5.2.6에서 본 컬렉션과 모션 경로를, 4.5 작업은 4.5.18에서 스냅을 켜고 끈 키 이동을 확인한다. ③ 기존 버전과 같은 포즈를 내보내 결과가 일치하면 납품 명세에 검증 버전을 기록한다.",
        "scope": "Blender 5.2 LTS 또는 4.5 LTS로 리깅 원본·액션을 납품하는 작업.",
        "business": "의뢰인이 원본을 열거나 키를 수정하는 계약이라면, 렌더 영상뿐 아니라 편집 가능한 파일의 검수 기준에도 반영할 수 있다.",
        "decision": "현재 쓰는 LTS 계열 안에서 선별 적용한다. 이 수정만을 이유로 4.5 프로젝트를 5.2로 옮길 필요는 없다.",
        "limit": "릴리스 노트는 개별 리그의 복구나 서드파티 애드온·VRM 내보내기 호환성을 보장하지 않는다.",
        "priority": "높음",
        "category": "제작 툴",
        "sources": [
          {
            "label": "Blender 팀 Steam 공식 패치 노트 — 5.2.6·4.5.18 LTS, 2026-12-15",
            "url": "https://store.steampowered.com/oldnews/?appgroupname=Blender&appids=365670&feed=steam_community_announcements&l=koreana"
          }
        ]
      },
      {
        "title": "Unity 6000.7.1f1: Animator 번들 재빌드 수정, 메시 최적화는 별도 검수",
        "change": "2026-12-17 Unity가 6000.7.1f1을 배포했다. 에셋을 바꾸지 않아도 에디터의 이전 작업에 따라 AnimatorController가 든 AssetBundle의 내용과 검사값(CRC)이 달라지던 문제를 수정했다. 반면 Addressables 빌드에서 ‘Optimize Mesh Data’를 켜면 재질에 필요한 정점 데이터가 제거될 수 있는 문제는 미해결로 명시했다. ([unity.com](https://unity.com/fr/releases/editor/whats-new/6000.7.1f1))",
        "why": "같은 원본으로 만든 번들이 달라지는 문제와, 빌드 뒤 재질 표현이 달라지는 문제는 구분해야 한다. 첫 번째 수정이 두 번째 문제까지 해결한 것은 아니다. ([unity.com](https://unity.com/fr/releases/editor/whats-new/6000.7.1f1))",
        "action": "① 의뢰인의 지정 Unity 버전과 번들 방식을 확인한다. ② 6000.7.1f1 시험본에서 같은 AnimatorController를 두 번 빌드해 CRC를 비교한다. ③ Addressables를 쓴다면 메시 최적화를 켠 빌드와 끈 빌드에서 얼굴·의상의 셰이딩을 같은 조명으로 비교한다.",
        "scope": "Unity 6.7 계열에서 AnimatorController 포함 번들 또는 Addressables를 직접 만들어 전달하는 프로젝트.",
        "business": "번들 재납품 때 변경 여부를 설명하는 데 유용하다. 재질 검수는 에디터 캡처가 아니라 고객이 실행할 빌드를 기준으로 잡는 편이 낫다.",
        "decision": "고객 환경이 6.7 계열이고 번들 재현성이 중요한 건부터 시험한다. 다른 버전을 지정한 방송 SDK 프로젝트는 그대로 유지한다.",
        "limit": "미해결 메시 문제의 조건은 Addressables와 해당 최적화 옵션의 조합이다. 모든 아바타나 특정 툰 셰이더의 결함으로 일반화할 수 없다.",
        "priority": "높음",
        "category": "납품",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트 — 6000.7.1f1 수정 사항·알려진 문제, 2026-12-17",
            "url": "https://unity.com/fr/releases/editor/whats-new/6000.7.1f1"
          }
        ]
      },
      {
        "title": "스텔라이브: 단체 무대는 사전 녹화로 안내, 공연 당일 아크릴 스탠드 14종 추가 공개",
        "change": "공연 안내는 2026-12-13에 나왔고, 공지된 공연 일시는 2026-12-20 19:00(KST)이었다. 이번 주 새 내용은 두 가지다. 12-19 주최 측이 단체 무대는 사전 녹화 영상으로 선보이고 다시보기는 별도 안내한다고 밝혔다. 12-20 22:00에는 한정 굿즈에 아크릴 스탠드 14종을 추가 공개했다. ([stellive.me](https://stellive.me/news/17270?category=250&utm_source=openai))",
        "why": "‘공연용 아바타’라는 의뢰명만으로는 무대 영상, 다시보기, 실물 상품 중 어디까지 만들고 사용할지 알 수 없다. 견적을 낼 때 이 세 가지를 나눠 묻기 좋은 사례다.",
        "action": "① 견적 전에 실시간 구동 모델·사전 녹화 영상·인쇄용 이미지 중 필요한 산출물을 표시해 달라고 한다. ② 녹화분의 승인일과 공연일을 별도 마감으로 적는다. ③ 다시보기 게시와 상품화는 허용 매체·기간·품목 및 추가 작업비를 각각 합의한다.",
        "scope": "버추얼 콘서트용 모델·영상·캐릭터 상품 이미지를 함께 의뢰받는 제작자.",
        "business": "방송 모델 납품 뒤 고해상도 인쇄용 포즈나 추가 렌더를 요청받는 경우, 최초 견적에 포함됐는지 판단할 기준을 만들 수 있다.",
        "decision": "신규 공연 견적서부터 산출물과 이용 범위를 분리한다. 이 사례 자체를 신규 모델러 모집이나 시장 수요 증가의 근거로 쓰지는 않는다.",
        "limit": "공개된 것은 공연 운영 방식과 상품 구성이다. 굿즈에 3D 렌더를 사용했는지, 외주를 줬는지, 계약 단가와 권리 범위가 무엇인지는 확인되지 않았다.",
        "priority": "보통",
        "category": "행사 및 업계 뉴스",
        "sources": [
          {
            "label": "스텔라이브 공식 공연 안내 — 2026-12-13",
            "url": "https://stellive.me/news/17270?category=250"
          },
          {
            "label": "스텔라이브 공식 D-1 공지 — 단체 무대·다시보기 안내, 2026-12-19",
            "url": "https://stellive.me/news/17363"
          },
          {
            "label": "스텔라이브 공식 굿즈 추가 품목 공지 — 2026-12-20",
            "url": "https://stellive.me/news/288331"
          }
        ]
      },
      {
        "title": "Blender Studio, 얼굴 표정 포징 신규 강좌 소개",
        "change": "2026-12-15 Blender Studio가 공식 영상으로 신규 강좌 ‘Mastering Facial Animation’을 소개했다. 얼굴 포즈의 작은 차이로 캐릭터의 인상과 표현을 살리는 교육 자료다. Blender 기능 업데이트는 아니다. ([youtube.com](https://www.youtube.com/watch?v=p59IPsbyJ_k&utm_source=openai))",
        "why": "표정 커미션에서는 셰이프 키가 작동하는지와 방송 화면에서 의도한 감정으로 읽히는지가 서로 다른 검수 항목이다. 후자를 점검하는 연습에 적합하다.",
        "action": "① 작업 중인 캐릭터에서 의뢰인이 중요하게 보는 표정 하나를 고른다. ② 입 모양만 바꾼 안과 눈·눈썹까지 조정한 안을 같은 방송 화면 크기로 캡처한다. ③ 의뢰인이 선택한 안을 표정 승인 시트에 남긴다.",
        "scope": "얼굴 셰이프 키와 표정 프리셋을 직접 디자인하거나 승인용 시안을 만드는 작업.",
        "business": "‘더 자연스럽게’라는 수정 요청을 눈·눈썹·입 중 무엇을 바꿀지 정하는 시안 비교로 전환할 수 있다.",
        "decision": "표정 방향을 확정하기 전인 작업에 활용한다. 이미 승인된 표정을 일괄 수정할 필요는 없다.",
        "limit": "공식 소개에서 확인되는 주제는 얼굴 포징이다. VRM 표정 매핑이나 실시간 트래킹 호환성을 검증하는 자료로 보지는 않았다.",
        "priority": "참고",
        "category": "학습 자료",
        "sources": [
          {
            "label": "Blender Studio 공식 영상 — New in: Mastering Facial Animation Training, 2026-12-15",
            "url": "https://www.youtube.com/watch?v=p59IPsbyJ_k"
          }
        ]
      }
    ],
    "note": "정규호 조사 기간은 한국 시간 2026-12-14 00:00 이상, 2026-12-21 00:00 미만이다. 12월 21일 공개분은 제외했다. VRM·Warudo·lilToon·NiloToon, SOOP·치지직 아바타 발주와 모집, 커미션 가격·견적·계약·납품, 저작권·에셋 라이선스, 세무·사업 운영, 디자인·셰이딩·학습 자료도 검색했다. 가격표는 게시일이나 기간 내 가격 변경을 확인하지 못해 싣지 않았다. 국내 법률·세금과 에셋 약관도 적용일·변경 내용을 확인한 신규 원문이 없어 변경 기사에서 제외했다. 미수록은 공개 검색으로 검증하지 못했다는 뜻이지, 변경이나 비공개 발주가 없었다는 뜻은 아니다."
  },
  {
    "date": "2026-12-28",
    "status": "신규 발행",
    "edition": "regular",
    "title": "3D 버튜버 제작 주간 브리핑 | VRM 0.x 텍스처 누락 수정, 공연 다시보기에서 빠진 한 곡 | 2026-12-28",
    "tags": [
      "Blender",
      "VRM",
      "납품",
      "저작권",
      "계약",
      "견적",
      "학습 자료",
      "행사 및 업계 뉴스"
    ],
    "items": [
      {
        "title": "Blender 5.2.3 이상에서 VRM 0.x를 납품한다면 텍스처를 다시 확인하세요",
        "change": "2026-12-25자 공식 릴리스 노트에서 VRM Add-on for Blender 4.10.8은 Blender 5.2.3 이상에서 VRM 0.x 파일을 내보낼 때 텍스처가 빠지는 오류를 수정했다. Blender 3.6.0에서 애드온 등록에 실패하던 별개의 오류도 수정했다. ([github.com](https://github.com/saturday06/VRM-Addon-for-Blender/releases/tag/v4.10.8))",
        "why": "검수 대상은 Blender 작업 화면이 아니라 고객이 받을 .vrm 파일이다. 원본에서 얼굴과 의상이 정상으로 보여도 내보낸 파일에 텍스처가 들어갔다는 보장은 없다.",
        "action": "① 납품 대기 목록에서 Blender 5.2.3 이상·VRM 0.x 조합을 찾는다. ② 원본을 복제하고 애드온 4.10.8로 다시 내보낸다. ③ 새 파일만 고객 지정 앱에 불러와 얼굴·눈·의상 텍스처를 승인 시안과 대조한다. ④ 이미 전달한 파일은 누락이 확인된 건만 교체한다.",
        "scope": "Blender에서 VRM 0.x를 직접 내보내는 제작자와 해당 파일을 검수하는 발주자.",
        "business": "재출력이 필요한 납품 건을 좁힐 수 있다. 텍스처 누락을 고객의 디자인 변경 요청과 구분해 처리할 사안이다.",
        "decision": "해당 버전 조합으로 이번 주 납품할 파일부터 검수한다. 이 수정만을 이유로 VRM 1.0 프로젝트까지 일괄 재출력하지 않는다.",
        "limit": "릴리스 노트는 수정 범위를 밝히지만 기존 납품물 중 어느 파일이 영향을 받았는지는 알려주지 않는다.",
        "priority": "높음",
        "category": "납품",
        "sources": [
          {
            "label": "saturday06 · VRM Add-on for Blender 4.10.8 공식 릴리스 노트 (2026-12-25)",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/releases/tag/v4.10.8"
          }
        ]
      },
      {
        "title": "스텔라이브 크리스마스 공연, 다시보기는 이용 허가 때문에 한 곡 제외",
        "change": "스텔라이브는 2026-12-19에 공연 전날 공지를 냈고, 12-20에 온라인 콘서트 ‘OUR LITTLE CHRISTMAS’를 열었다. 이번 주의 새 소식은 12-24 공개한 공식 다시보기다. 스텔라이브는 저작권 이용 허가와 관련해 공연곡 한 곡을 뺀 편집본이라고 명시했다. ([youtube.com](https://www.youtube.com/watch?v=Q3EzXhoZqFQ&utm_source=openai))",
        "why": "공연에 쓴 장면이 다시보기에도 그대로 남는 것은 아니다. 곡별 영상을 만드는 작업과 나중에 특정 곡을 빼고 다시 출력하는 작업은 견적 단계에서 구분할 수 있다.",
        "action": "① 발주서에 생방송·다시보기·홍보 클립을 나눠 적는다. ② 곡별로 사용 허가를 확인할 담당자와 확인 기한을 정한다. ③ 허가 미확정 구간은 분리 편집할 수 있게 보관하고, 대체 컷 제작과 재출력 비용을 견적서에 구분한다.",
        "scope": "버추얼 공연용 아바타뿐 아니라 곡별 연출·렌더·공연 후 편집본까지 맡는 프리랜서.",
        "business": "모델 파일만 인도하는 계약과 공연 후 재편집까지 맡는 계약의 작업 범위를 구분할 근거가 된다.",
        "decision": "편집본 납품이 있는 의뢰에 우선 적용한다. 모델링만 맡는다면 음악 권리 확인까지 제작자 책임으로 넣기보다 발주자와 담당 범위를 먼저 정한다.",
        "limit": "공식 설명은 제외 사유만 밝혔다. 권리자, 계약 조항, 비용은 공개되지 않았으며 한국 저작권법이 이번 주 바뀌었다는 뜻도 아니다.",
        "priority": "높음",
        "category": "행사 및 업계 뉴스",
        "sources": [
          {
            "label": "스텔라이브 공식 유튜브 · 공연 전날 공지 (2026-12-19)",
            "url": "https://www.youtube.com/watch?v=Q3EzXhoZqFQ"
          },
          {
            "label": "스텔라이브 공식 유튜브 · 공연 다시보기 및 편집 사유 (2026-12-24)",
            "url": "https://www.youtube.com/watch?v=oQoYUMd_AhQ"
          }
        ]
      },
      {
        "title": "Blender 리깅 실습 공개: 무릎 웨이트와 발 구르기를 완성 리그와 비교",
        "change": "2026-12-22 제작자 BrianKouhi가 무료 캐릭터 리깅 강의를 공개했다. 연습용 Bandit 모델과 완성 리그를 안내하며, 영상에서 웨이트 할당(25:36), 다리 IK(40:48), 발 구르기 제어(43:19)를 차례로 시연한다. ([youtube.com](https://www.youtube.com/watch?v=IGKfoq4YHt0&utm_source=openai))",
        "why": "무릎을 굽힐 때 메시가 찌그러지는 문제와 발뒤꿈치를 들 때 발이 잘못 회전하는 문제를 따로 연습할 수 있다. 처음부터 전체 리그를 새로 만들 필요가 없다.",
        "action": "① 연습 모델에서 무릎 굽힘과 뒤꿈치 들기 포즈를 하나씩 만든다. ② 같은 포즈를 완성 리그에 적용해 웨이트와 컨트롤러 동작을 각각 비교한다. ③ 자기 아바타에 적용한 뒤에는 목표 방송 앱에서도 두 포즈를 다시 확인한다.",
        "scope": "Blender에서 전신 아바타의 하체 리깅과 변형 검수를 익히려는 제작자.",
        "business": "전신 리깅 커미션의 승인 시안에 어떤 동작을 담을지 정하는 연습 자료다.",
        "decision": "하체 변형이 반복해서 수정 요청을 받는다면 해당 구간부터 본다. VRM 내보내기나 실시간 트래킹 설정 강의로 대체해서 보지는 않는다.",
        "limit": "제작자 설명에서 실습 파일의 상업적 재배포 허가나 특정 Blender 버전 요건은 확인되지 않았다. 고객에게 넘길 파일에 예제 모델·리그를 포함하지 않는다.",
        "priority": "보통",
        "category": "학습 자료",
        "sources": [
          {
            "label": "BrianKouhi · Professional Character Rigging Workflow in Blender 제작자 원문 (2026-12-22)",
            "url": "https://www.youtube.com/watch?v=IGKfoq4YHt0"
          }
        ]
      },
      {
        "title": "임박 행사: 홀로라이브 카운트다운, 일부 사전 녹화와 게임 내 특별 무대 예고",
        "change": "발표일은 2026-11-20, 개최 예정일은 2026-12-31이다. 홀로라이브는 연말 특집과 카운트다운을 한 채널에서 12시간 연속 송출하고, 카운트다운 공연은 한국 시간 22:30경 시작한다고 공지했다. 공연 일부는 사전 녹화이며 ‘hololive Dreams’의 특별 무대를 활용할 예정이다. 이번 주 신규 발표가 아닌 임박 행사로 수록한다. ([hololive.hololivepro.com](https://hololive.hololivepro.com/news/20261120-02-87/))",
        "why": "한 방송에 들어가는 공연이라도 사전 녹화 영상과 현장 송출용 아바타는 발주자가 받아야 할 파일과 승인 시점이 다를 수 있다.",
        "action": "① 공연 문의를 받으면 장면별로 영상 납품인지 실시간 구동인지 표시한다. ② 녹화분은 영상 규격·편집 마감일을, 실시간분은 실행 환경·리허설 날짜를 확인한다. ③ 두 방식이 섞이면 각각의 검수 시간을 견적에 적는다.",
        "scope": "버추얼 공연의 무대·아바타·사전 렌더 영상을 함께 제안하는 제작자.",
        "business": "‘공연용 1식’이라는 요청을 영상 제작과 실시간 구동 지원으로 나눠 견적을 낼 때 참고할 사례다.",
        "decision": "공연형 의뢰의 사전 질문을 정리하는 데만 활용한다. 해당 행사에 외주 모집이 열렸다는 뜻은 아니다.",
        "limit": "주최 측이 예고한 구성이다. 실제 송출 결과, 사용 툴, 외주 규모와 제작비는 확인되지 않았다.",
        "priority": "참고",
        "category": "행사 및 업계 뉴스",
        "sources": [
          {
            "label": "홀로라이브 공식 뉴스 · 연말 특집 및 카운트다운 공연 발표 (2026-11-20)",
            "url": "https://hololive.hololivepro.com/news/20261120-02-87/"
          }
        ]
      }
    ],
    "note": "정규 발행 기준은 한국 시간 2026-12-21 00:00 이상, 12-28 00:00 미만이다. 12-28 당일 발표는 넣지 않았고, 예정 행사는 개최 결과와 구분했다. 가격·시장 수요·SOOP/치지직 발주, 계약·견적·납품, 저작권·에셋 라이선스, 세금·사업 운영, 제작 툴과 학습 자료를 검색했다. 커미션 판매 페이지는 검색됐지만 기간 내 게시일 또는 가격 변경일을 검증하지 못해 단가와 시장 평균을 싣지 않았다. 모집·법령·세제·라이선스도 이번 주에 적용되는 변경을 원문으로 특정하지 못한 경우 제외했다. 이는 변경이나 발주가 없었다는 뜻이 아니다."
  }
];

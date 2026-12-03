window.BRIEFINGS = [
  {
    "date": "2026-10-12",
    "title": "VRM Add-on 4.10.0 / 4.10.1 · VRM Toolkit 1.0.19 · Unity 6000.6.5f1",
    "tags": [
      "VRM",
      "Unity"
    ],
    "status": "기록 기반 재구성",
    "items": [
      {
        "title": "VRM Add-on 4.10.0 / 4.10.1",
        "change": "당시 브리핑에서 스프링 본 및 VRM 0.x 관련 오류 수정이 언급됐다.",
        "why": "VRM 내보내기와 물리 효과의 안정성을 확인할 필요가 있다.",
        "action": "VRM 0.x 모델과 스프링 본이 포함된 복사본을 재출력하고 트래킹 프로그램에서 검수한다.",
        "sources": [
          {
            "label": "Blender Extensions 버전 기록",
            "url": "https://extensions.blender.org/add-ons/vrm/versions/"
          }
        ]
      },
      {
        "title": "VRM Toolkit 1.0.19",
        "change": "당시 기록은 매핑 및 검증 관련 변경을 언급한다. 세부 항목 및 원문 링크는 미확보.",
        "why": "휴머노이드 매핑 오류를 납품 전에 발견하는 데 관련된다.",
        "action": "본 매핑과 검증 결과를 기존 버전과 비교한다.",
        "sources": []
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
        ]
      }
    ],
    "note": "과거 대화에서 확보한 주제 및 세부 요약을 바탕으로 재구성했습니다. 전체 원문이 아니며 변경 사항은 이번 작업에서 독립적으로 재검증하지 않았습니다. 중요성과 실행 항목은 새로 작성한 실무 권고이며, 링크는 기존 기록 또는 해당 버전의 참고 위치입니다. 미확보 사항은 명시했습니다."
  },
  {
    "date": "2026-10-19",
    "title": "PhotoBooth 0.1.5 · Unity 6000.6.6f1",
    "tags": [
      "제작 툴",
      "Unity"
    ],
    "status": "기록 기반 재구성",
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
        ]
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
        ]
      }
    ],
    "note": "과거 대화에서 확보한 주제 및 세부 요약을 바탕으로 재구성했습니다. 전체 원문이 아니며 변경 사항은 이번 작업에서 독립적으로 재검증하지 않았습니다. 중요성과 실행 항목은 새로 작성한 실무 권고이며, 링크는 기존 기록 또는 해당 버전의 참고 위치입니다. 미확보 사항은 명시했습니다."
  },
  {
    "date": "2026-10-26",
    "title": "Blender 4.5.15 / 5.2.3 LTS · Unity 6000.6.7f1",
    "tags": [
      "Blender",
      "Unity"
    ],
    "status": "기록 기반 재구성",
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
        ]
      },
      {
        "title": "Unity 6000.6.7f1",
        "change": "당시 기록에서 FBX 보안 및 애니메이션 이벤트 관련 수정이 언급됐다.",
        "why": "FBX 교환 및 애니메이션 기반 제작 과정에 관련된다.",
        "action": "FBX 임포트와 애니메이션 이벤트가 기존처럼 작동하는지 확인한다.",
        "sources": [
          {
            "label": "Unity 공식 릴리스 노트",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.7f1"
          }
        ]
      }
    ],
    "note": "과거 대화에서 확보한 주제 및 세부 요약을 바탕으로 재구성했습니다. 전체 원문이 아니며 변경 사항은 이번 작업에서 독립적으로 재검증하지 않았습니다. 중요성과 실행 항목은 새로 작성한 실무 권고이며, 링크는 기존 기록 또는 해당 버전의 참고 위치입니다. 미확보 사항은 명시했습니다."
  },
  {
    "date": "2026-11-02",
    "title": "VRM Add-on 4.10.3 · VMagicMirror 5.2.0 · Unity 6000.3.27f2",
    "tags": [
      "VRM",
      "Unity",
      "제작 툴"
    ],
    "status": "기록 기반 재구성",
    "items": [
      {
        "title": "VRM Add-on 4.10.3",
        "change": "당시 기록에서 MMD 콜라이더 관련 오류 수정이 언급됐다.",
        "why": "MMD 기반 모델의 물리 설정을 옮길 때 관련될 수 있다.",
        "action": "콜라이더 위치와 스프링 본 동작을 내보내기 전후로 비교한다.",
        "sources": [
          {
            "label": "VRM Add-on 릴리스 기록",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/releases/tag/v4.10.3"
          }
        ]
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
        ]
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
        ]
      }
    ],
    "note": "과거 대화에서 확보한 주제 및 세부 요약을 바탕으로 재구성했습니다. 전체 원문이 아니며 변경 사항은 이번 작업에서 독립적으로 재검증하지 않았습니다. 중요성과 실행 항목은 새로 작성한 실무 권고이며, 링크는 기존 기록 또는 해당 버전의 참고 위치입니다. 미확보 사항은 명시했습니다."
  },
  {
    "date": "2026-11-09",
    "title": "VRM Add-on 4.10.4 · Unity 6000.6.8f1",
    "tags": [
      "VRM",
      "Unity"
    ],
    "status": "기록 기반 재구성",
    "items": [
      {
        "title": "VRM Add-on 4.10.4",
        "change": "당시 브리핑은 본 할당 처리시간 13.3%, VRM 1.0 표정 미리보기 처리시간 56.3% 감소를 언급했다. 측정 조건 및 원문은 미확보.",
        "why": "본 매핑과 표정 설정 작업의 대기 시간을 줄일 가능성이 있다.",
        "action": "같은 모델에서 본 할당과 표정 미리보기 시간을 비교한다.",
        "sources": [
          {
            "label": "VRM Add-on 릴리스 기록",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/releases/tag/v4.10.4"
          }
        ]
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
        ]
      }
    ],
    "note": "과거 대화에서 확보한 주제 및 세부 요약을 바탕으로 재구성했습니다. 전체 원문이 아니며 변경 사항은 이번 작업에서 독립적으로 재검증하지 않았습니다. 중요성과 실행 항목은 새로 작성한 실무 권고이며, 링크는 기존 기록 또는 해당 버전의 참고 위치입니다. 미확보 사항은 명시했습니다."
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
    "status": "기록 기반 재구성",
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
        ]
      },
      {
        "title": "VRM Add-on 4.10.5",
        "change": "당시 브리핑에서 Blender 5.3 지원을 언급했다.",
        "why": "Blender 버전 변경 시 VRM 내보내기 호환성을 검토할 근거가 된다.",
        "action": "복사본에서 VRM 출력과 트래킹 프로그램 임포트를 확인한다.",
        "sources": [
          {
            "label": "VRM Add-on 릴리스 기록",
            "url": "https://github.com/saturday06/VRM-Addon-for-Blender/releases/tag/v4.10.5"
          }
        ]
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
        ]
      },
      {
        "title": "채용공고 / 시장 동향",
        "change": "기존 제목에 채용공고가 포함됐다. 기업명, 모집 내용 및 원문은 미확보.",
        "why": "단일 채용 사례로 시장 전체 수요를 판단할 수 없다.",
        "action": "원문 확보 전에는 시장 수요 변화의 근거로 사용하지 않는다.",
        "sources": []
      }
    ],
    "note": "과거 대화에서 확보한 주제 및 세부 요약을 바탕으로 재구성했습니다. 전체 원문이 아니며 변경 사항은 이번 작업에서 독립적으로 재검증하지 않았습니다. 중요성과 실행 항목은 새로 작성한 실무 권고이며, 링크는 기존 기록 또는 해당 버전의 참고 위치입니다. 미확보 사항은 명시했습니다."
  },
  {
    "date": "2026-11-23",
    "title": "MELIGO Creator 1.2",
    "tags": [
      "제작 툴"
    ],
    "status": "일부 복원",
    "items": [
      {
        "title": "MELIGO Creator 1.2",
        "change": "기존 기록에서 1.2 버전이 소개된 것은 확인되나 세부 원문 및 출처 링크는 미확보.",
        "why": "제작 도구의 기능 변경은 포트폴리오 영상 제작에 관련될 수 있다.",
        "action": "공식 변경 기록을 확보한 후 촬영 및 트래킹 기능을 별도 프로젝트에서 테스트한다.",
        "sources": []
      }
    ],
    "note": "제목 외 구체적인 당시 원문과 출처를 확보하지 못했습니다. 중요성과 실행 항목은 새로 작성한 일반 권고입니다."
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
        ]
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
        ]
      }
    ],
    "note": "기존 브리핑에서는 UniVRM·VRM Add-on·lilToon·Warudo·MELIGO/NiloToon 신규 정식 릴리스나 상업 라이선스 변경 및 국내 플랫폼 수요 변화를 뒷받침할 근거를 확인하지 못했다고 기록했습니다. 과거 답변을 보존한 것이며 현재 재검증한 정보는 아닙니다."
  },
  {
    "date": "2026-12-03",
    "status": "신규 발행",
    "title": "3D 버튜버 제작 주간 브리핑 | Unity 6000.6.11f1, 아바타 렌더 순서·조명 오류 수정",
    "tags": [
      "Unity",
      "워크플로"
    ],
    "items": [
      {
        "title": "Unity 6000.6.11f1: 배치 빌드에서 머티리얼 렌더 순서 유지",
        "change": "2026-11-26 출시. Unity는 배치 모드 빌드가 머티리얼의 사용자 지정 렌더 큐 값을 덮어쓰던 오류를 수정했다. URP Forward+에서는 카메라가 Render Texture로 출력하고 Render Scale이 1이 아닐 때 포인트 라이트가 사라지거나 타일 모양으로 잘리던 오류도 수정했다. ([unity.com](https://unity.com/releases/editor/whats-new/6000.6.11f1))",
        "why": "실무 판단: 앞머리와 속눈썹이 겹치는 순서를 수동으로 맞췄다면, 에디터에서는 멀쩡하고 납품 빌드에서만 겹침이 달라지는 원인 하나를 줄일 수 있다. 방송용 카메라 출력에서만 얼굴 조명이 네모나게 끊겼다면 셰이더를 고치기 전에 두 번째 수정 조건부터 확인할 만하다.",
        "action": "Unity 6.6을 쓰는 프로젝트는 복사본을 6000.6.11f1로 열고 평소 납품 방식대로 배치 빌드한다. 빌드 전후 머티리얼의 Render Queue 값과 얼굴 클로즈업을 비교한다. URP Forward+ 방송 카메라를 쓴다면 실제 납품용 Render Scale과 Render Texture로 출력한 화면까지 검수한다.",
        "sources": [
          {
            "label": "Unity 공식 에디터 릴리스 노트 — 6000.6.11f1 (2026-11-26)",
            "url": "https://unity.com/releases/editor/whats-new/6000.6.11f1"
          }
        ]
      }
    ],
    "note": "수동 시험 발행 (정규 주간 발행과 별도). 발행일 2026-12-03. 조사 기간은 한국 시간 2026-11-26 00:00부터 2026-12-03 00:00 직전까지다. Blender, VRM Add-on, UniVRM, lilToon의 공개 릴리스 기록도 확인했다. Warudo·NiloToon 변경 및 SOOP·치지직 아바타 발주·모집은 기간 내 날짜와 내용을 함께 검증한 원문을 확보하지 못해 싣지 않았다. 이는 업데이트나 발주가 없었다는 뜻이 아니다."
  }
];

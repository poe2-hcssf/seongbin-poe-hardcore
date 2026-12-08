/* 듀얼리스트 캠페인 스킬 콤보 — 영상 대본(12-07 업로드)에서 옮긴 페이지. 문장은 대본.md, 챕터는 챕터.txt 기준.
   이미지는 assets/(내 스킬창 캡처)와 ../../assets/poe2/(에셋 라이브러리). */
window.BUILD = {
  siteTitle: "성빈 PoE 하드코어",
  title: "듀얼리스트 캠페인 스킬 콤보",
  sections: [
  {
    "id": "intro",
    "nav": "소개",
    "type": "hero",
    "dwell": 5,
    "accent": "gold",
    "eyebrow": "듀얼리스트 · 캠페인",
    "title": "스킬 콤보",
    "subtitle": "구간별 보스를 녹여버리는 국민 스킬 콤보, 순서와 이유까지.",
    "image": "../../assets/poe2/class-art/나이트.webp"
  },
  {
    "id": "keywords",
    "type": "marquee",
    "dwell": 4,
    "accent": "gold",
    "title": "이 콤보를 이루는 것들",
    "rows": [
      [
        "흘려보내기",
        "모래 휩쓸기",
        "교전",
        "위협",
        "대지 분리",
        "칼날 내리꽂기",
        "회오리바람",
        "메아리치는 타격",
        "칼날 도관",
        "피의 격노",
        "바알 깃발"
      ],
      [
        "목전",
        "포악함",
        "충돌 충격파",
        "격노",
        "빠른 공격",
        "범위 집중",
        "기세",
        "퀄리티 20%",
        "모래 태세",
        "격분 충전"
      ]
    ]
  },
  {
    "id": "chapters",
    "nav": "챕터",
    "type": "specs",
    "dwell": 6,
    "accent": "gold",
    "title": "영상 챕터",
    "rows": [
      [
        "0:00",
        "인트로"
      ],
      [
        "0:31",
        "액트 1장 · 두 버튼으로 진행"
      ],
      [
        "1:14",
        "모래 휩쓸기와 강력 기절"
      ],
      [
        "1:42",
        "한 사이클 정리"
      ],
      [
        "2:18",
        "지오너 전에 배울 스킬 세 가지"
      ],
      [
        "3:18",
        "1차 전직과 회오리바람"
      ],
      [
        "4:43",
        "액트 3장 · 최종 스킬"
      ],
      [
        "5:34",
        "1번 콤보 · 8개 스킬"
      ],
      [
        "6:11",
        "인트로에서 보여드린 콤보"
      ],
      [
        "6:43",
        "맵핑 반복"
      ],
      [
        "7:33",
        "이동 속도 페널티 줄이기"
      ],
      [
        "8:10",
        "93%는 이렇게 나옵니다"
      ],
      [
        "9:44",
        "기동성 보조 젬은 필요 없습니다"
      ],
      [
        "10:42",
        "마무리"
      ]
    ]
  },
  {
    "id": "zoom",
    "type": "zoomhero",
    "dwell": 4,
    "accent": "orange",
    "title": "새 스킬 없이 끝까지",
    "subtitle": "레벨 31에 스킬 세 가지를 더한 뒤로는, 같은 콤보 고리를 끝까지 돌립니다.",
    "image": "../../assets/poe2/classes/듀얼리스트/나이트 어센던시 노드.webp"
  },
  {
    "id": "numbers",
    "nav": "수치",
    "type": "statband",
    "dwell": 5,
    "accent": "green",
    "title": "숫자로 보는 콤보",
    "stats": [
      {
        "value": 93,
        "unit": "%",
        "label": "이동 속도 페널티 감소 (퀄리티 + 패시브 트리)"
      },
      {
        "value": 8,
        "unit": "개",
        "label": "최고 대미지 1번 콤보의 스킬 수"
      },
      {
        "value": 35,
        "unit": "%",
        "label": "전투의 춤: 이동 중 공격 피해"
      }
    ]
  },
  {
    "id": "act1",
    "nav": "액트 1장",
    "type": "feature",
    "dwell": 4,
    "accent": "blue",
    "title": "액트 1장 · 두 버튼으로 진행",
    "items": [
      {
        "title": "흘려보내기",
        "text": "누르고 있으면 자동 패링. 성공하면 대상이 받는 공격 피해 50% 증폭 디버프.",
        "image": "assets/let-flow.webp"
      },
      {
        "title": "모래 휩쓸기",
        "text": "기절 준비 완료 상태의 적을 강력 기절시키면 모래 태세. 포악함·충돌 충격파를 넣습니다.",
        "image": "assets/sand-sweep.webp"
      },
      {
        "title": "검 베기",
        "text": "격노와 빠른 공격으로 사이클의 쉬는 구간을 메웁니다.",
        "image": ""
      }
    ]
  },
  {
    "id": "cycle",
    "nav": "사이클",
    "type": "timeline",
    "dwell": 3,
    "accent": "orange",
    "title": "한 사이클 정리",
    "items": [
      {
        "time": "1",
        "title": "흘려보내기",
        "text": "공격을 막으며 디버프를 걸고, 목전 보조 젬으로 기절 축적 30% 증폭."
      },
      {
        "time": "2",
        "title": "모래 휩쓸기",
        "text": "강력 기절과 함께 강한 피해, 모래 태세 진입."
      },
      {
        "time": "3",
        "title": "검 베기",
        "text": "기절 내성이 초기화되기 전까지 격노를 모으며 대미지를 쌓습니다."
      },
      {
        "time": "4",
        "title": "다시 1번으로",
        "text": "기절이 잘 쌓이는 게 확인되면 같은 흐름을 반복합니다."
      }
    ]
  },
  {
    "id": "geoner",
    "nav": "지오너 전",
    "type": "hscroll",
    "dwell": 3,
    "accent": "gold",
    "title": "지오너 전에 배울 스킬 세 가지",
    "rarity": "gem",
    "items": [
      {
        "name": "대지 분리",
        "rarity": "gem",
        "frame": "none",
        "image": "../../assets/poe2/skill-gems/듀얼리스트/대지 분리.webp",
        "props": [
          [
            "젬 레벨",
            "3"
          ]
        ],
        "mods": [
          "녹왕에게서 드랍",
          "매장된 칼날 생성"
        ]
      },
      {
        "name": "위협",
        "rarity": "gem",
        "frame": "none",
        "image": "../../assets/poe2/skill-gems/듀얼리스트/위협.webp",
        "props": [
          [
            "젬 레벨",
            "4"
          ]
        ],
        "mods": [
          "오검 농지, 수수께끼의 원무늬",
          "몬스터 무리 처치 후 획득",
          "다음 스킬 강화"
        ]
      },
      {
        "name": "칼날 내리꽂기",
        "rarity": "gem",
        "frame": "none",
        "image": "../../assets/poe2/skill-gems/듀얼리스트/칼날 내리꽂기.webp",
        "props": [
          [
            "젬 레벨",
            "5"
          ]
        ],
        "mods": [
          "사형 집행자 처치 후 레이티스 구출",
          "마을에서 레이티스 보상",
          "매장된 칼날 강화"
        ]
      }
    ]
  },
  {
    "id": "geoner-flow",
    "type": "steps",
    "dwell": 4,
    "accent": "gold",
    "title": "사용 흐름",
    "items": [
      {
        "title": "대지 분리",
        "text": "매장된 칼날을 몇 개 생성합니다.",
        "image": "assets/earth-split.webp"
      },
      {
        "title": "흘려보내기 + 모래 휩쓸기",
        "text": "모래 태세에 진입합니다.",
        "image": "assets/let-flow.webp"
      },
      {
        "title": "위협",
        "text": "다음 스킬을 강화합니다.",
        "image": "assets/menace.webp"
      },
      {
        "title": "칼날 내리꽂기",
        "text": "모래 태세에서 두 가지 매장된 칼날을 강화해 강력한 피해.",
        "image": "assets/blade-plunge.webp"
      }
    ]
  },
  {
    "id": "promotion",
    "nav": "전직",
    "type": "feature",
    "dwell": 4,
    "accent": "red",
    "title": "1차 전직과 회오리바람 · 레벨 22 기준",
    "items": [
      {
        "title": "1차 전직: 나이트",
        "text": "깃발 군주 어센던시 노드에서 바알 깃발을 배웁니다.",
        "image": "assets/banner-lord.webp"
      },
      {
        "title": "바알 깃발",
        "text": "사용하면 피의 장이 생성됩니다. 회오리바람이 피의 장을 흡수해 더 강한 피해.",
        "image": "assets/baal-biography.webp"
      },
      {
        "title": "회오리바람",
        "text": "묻힌 성소에서 하위 쥬얼러 오브를 얻어 3개 장착. 범위 집중, 격노, 기세.",
        "image": ""
      }
    ]
  },
  {
    "id": "lvl31",
    "nav": "레벨 31",
    "type": "cards",
    "dwell": 6,
    "accent": "purple",
    "title": "액트 3장 · 최종 스킬",
    "subtitle": "레벨 31에 배우는 세 가지 스킬.",
    "rarity": "gem",
    "items": [
      {
        "name": "메아리치는 타격",
        "rarity": "gem",
        "frame": "none",
        "image": "../../assets/poe2/skill-gems/듀얼리스트/메아리치는 타격.webp",
        "props": [
          [
            "레벨",
            "31"
          ]
        ],
        "mods": [
          "사용 시 잔상 2개 생성",
          "소모한 격분 충전 1개당 잔상 +1",
          "격분 소모 없이도 50% 피해 잔상 2개"
        ]
      },
      {
        "name": "칼날 도관",
        "rarity": "gem",
        "frame": "none",
        "image": "../../assets/poe2/skill-gems/듀얼리스트/칼날 도관.webp",
        "props": [
          [
            "레벨",
            "31"
          ]
        ],
        "mods": [
          "감전 지대 생성",
          "회오리바람이 원소 지대 효과를 띰"
        ]
      },
      {
        "name": "피의 격노",
        "rarity": "gem",
        "frame": "none",
        "image": "../../assets/poe2/skill-gems/듀얼리스트/피의 격노.webp",
        "props": [
          [
            "레벨",
            "31"
          ]
        ],
        "mods": [
          "모든 격노를 소모",
          "격노 1개당 5% 초과 확률로 격분 획득",
          "모래 휩쓸기 없이도 모래 태세 진입"
        ]
      }
    ]
  },
  {
    "id": "myth",
    "type": "text",
    "dwell": 6,
    "accent": "red",
    "text": "메아리치는 타격은 격분 충전이 없어도 씁니다."
  },
  {
    "id": "combo1",
    "nav": "1번 콤보",
    "type": "timeline",
    "dwell": 3,
    "accent": "blue",
    "title": "1번 콤보 · 8개 스킬",
    "items": [
      {
        "time": "1",
        "title": "흘려보내기",
        "text": "적을 흘려보내기 디버프에 겁니다."
      },
      {
        "time": "2",
        "title": "교전",
        "text": "흘려보낸 적을 명중시켜 격분 충전을 얻습니다."
      },
      {
        "time": "3",
        "title": "칼날 도관 + 바알 깃발",
        "text": "감전 지대와 피의 장을 설치합니다."
      },
      {
        "time": "4",
        "title": "모래 휩쓸기",
        "text": "격분 충전을 소모해 모래 태세에 진입합니다."
      },
      {
        "time": "5",
        "title": "위협 + 메아리치는 타격",
        "text": "공격 강화와 잔상 생성."
      },
      {
        "time": "6",
        "title": "회오리바람",
        "text": "적을 갈아버립니다."
      }
    ]
  },
  {
    "id": "intro-combo",
    "nav": "인트로 콤보",
    "type": "timeline",
    "dwell": 3,
    "accent": "green",
    "title": "인트로에서 보여드린 콤보",
    "items": [
      {
        "time": "1",
        "title": "칼날 도관 + 바알 깃발",
        "text": "감전 지대와 피의 장을 설치합니다."
      },
      {
        "time": "2",
        "title": "위협 + 메아리치는 타격",
        "text": "공격 강화와 잔상 생성."
      },
      {
        "time": "3",
        "title": "회오리바람",
        "text": "모래 태세 없이 더 단순하게, 빠르게 처치."
      }
    ]
  },
  {
    "id": "mapping",
    "nav": "맵핑",
    "type": "timeline",
    "dwell": 3,
    "accent": "orange",
    "title": "맵핑 반복",
    "items": [
      {
        "time": "1",
        "title": "첫 시동",
        "text": "앞의 두 콤보 중 하나로 시작합니다."
      },
      {
        "time": "2",
        "title": "칼날 도관",
        "text": "회오리바람에 흡수된 감전과 출혈이 사라지면 다시 설치합니다."
      },
      {
        "time": "3",
        "title": "피의 격노",
        "text": "쌓인 격노를 소모해 격분을 얻습니다."
      },
      {
        "time": "4",
        "title": "모래 휩쓸기",
        "text": "격분을 소모해 모래 태세에 진입합니다."
      },
      {
        "time": "5",
        "title": "회오리바람",
        "text": "모래 태세의 감전 회오리바람으로 맵핑합니다."
      }
    ]
  },
  {
    "id": "move",
    "type": "text",
    "dwell": 6,
    "accent": "gold",
    "text": "회오리바람의 가장 큰 단점, 이동 속도 페널티는 어떻게 할까요?"
  },
  {
    "id": "calc",
    "nav": "93%",
    "type": "bars",
    "dwell": 5,
    "accent": "green",
    "title": "93%는 이렇게 나옵니다",
    "items": [
      {
        "label": "스킬 퀄리티 20%",
        "value": 20,
        "text": "20% 감소",
        "color": "#1ba29b"
      },
      {
        "label": "기존 패시브 트리 (흩뿌리고 구경하기 5 + 뛰고 치기 5 + 길목 4)",
        "value": 14,
        "text": "14% 감소",
        "color": "#5db8ff"
      },
      {
        "label": "신규 준비 태세 노드 (핵심 25 + 작은 노드 10×3)",
        "value": 55,
        "text": "55% 감소",
        "color": "#b97fff"
      },
      {
        "label": "이동 중 스킬 사용 작은 노드 3×3",
        "value": 9,
        "text": "9% 감소",
        "color": "#ffd84a"
      },
      {
        "label": "전투의 춤 (이동 중 공격 피해 35%)",
        "value": 5,
        "text": "5% 증가",
        "color": "#e0402f"
      }
    ]
  },
  {
    "id": "total",
    "type": "statband",
    "dwell": 5,
    "accent": "green",
    "title": "합산",
    "stats": [
      {
        "value": 78,
        "unit": "%",
        "label": "패시브 트리 감소 (14 + 55 + 9)"
      },
      {
        "value": 93,
        "unit": "%",
        "label": "최종 감소 (78 + 20 − 5)"
      }
    ]
  },
  {
    "id": "mult",
    "nav": "합연산",
    "type": "specs",
    "dwell": 5,
    "accent": "blue",
    "title": "기동성 보조 젬은 필요 없습니다",
    "rows": [
      [
        "퀄리티·패시브 트리의 감소/증가",
        "합연산"
      ],
      [
        "기동성 보조 젬의 25% 감폭",
        "곱연산"
      ],
      [
        "93% 감소 뒤 남은 페널티",
        "7%"
      ],
      [
        "거기에 25% 감폭을 곱하면",
        "고작 1.75%"
      ]
    ]
  },
  {
    "id": "notes",
    "nav": "출처",
    "type": "specs",
    "dwell": 6,
    "accent": "orange",
    "title": "알아 두세요",
    "rows": [
      [
        "기준",
        "12월 11일 정식 출시 전 시연 빌드"
      ],
      [
        "근거",
        "인게임 툴팁과 공개된 선행 플레이 영상(직접 플레이 아님)"
      ],
      [
        "변경",
        "수치와 해금 시점은 바뀔 수 있고, 달라진 부분은 고정 댓글로 정정합니다"
      ],
      [
        "참고 영상",
        "KingKongor · 김학구 HAKGU · Angormus · AlkaizerSenpai · Kondyss"
      ],
      [
        "배경음",
        "Path of Exile 'Oriath Square' (Grinding Gear Games)"
      ]
    ]
  },
  {
    "id": "end",
    "nav": "마무리",
    "type": "ending",
    "dwell": 5,
    "accent": "gold",
    "title": "감사합니다.",
    "subtitle": "막히는 구간이나 궁금한 콤보는 댓글로 남겨 주세요. 다음 영상에서 이어서 다룹니다."
  }
] };

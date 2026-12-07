/*
 * 빌드 데이터. 이 파일만 바꾸면 페이지 내용이 바뀝니다.
 * 아래 내용은 전부 "예시"입니다. 실제 빌드를 넣을 때 교체하세요.
 * image 경로는 assets/ 아래 파일(예: "assets/skills/xxx.webp"). 비워 두면 자리표시 도형이 나옵니다.
 *
 * 섹션 type:
 *   hero     — 첫 화면(큰 제목, 부제, 스크롤 시 축소)
 *   statband — 큰 숫자 띄(카운트업)
 *   cards    — 카드 격자(스킬·장비 등), items: [{name, sub, image}]
 *   steps    — 스크롤 따라 단계가 바뀌는 고정(sticky) 구간, items: [{title, text, image}]
 *   text     — 큰 문장 한 덩어리
 *   specs    — 표(항목/값)
 *   ending   — 마무리
 * dwell: 챕터별 멈춤 모드에서 이 섹션에 머무는 시간(초, 기본 4)
 */
window.BUILD = {
  siteTitle: "성빈 PoE 하드코어",
  sections: [
    {
      id: "intro", nav: "소개", type: "hero", dwell: 5,
      eyebrow: "예시 · 하드코어 빌드",
      title: "빌드 이름",
      subtitle: "한 줄로 말하는 이 빌드의 핵심.",
      image: ""
    },
    {
      id: "numbers", nav: "수치", type: "statband", dwell: 5,
      title: "숫자로 보는 빌드",
      stats: [
        { value: 6200, unit: "", label: "최대 생명력 (예시)" },
        { value: 75, unit: "%", label: "저항 (예시)" },
        { value: 12, unit: "초", label: "보스 처치 (예시)" }
      ]
    },
    {
      id: "skills", nav: "스킬", type: "cards", dwell: 6,
      title: "핵심 스킬",
      subtitle: "무엇으로 때리고 무엇으로 사는지.",
      items: [
        { name: "스킬 이름 1", sub: "보조 젬 A · B · C", image: "" },
        { name: "스킬 이름 2", sub: "보조 젬 A · B · C", image: "" },
        { name: "스킬 이름 3", sub: "보조 젬 A · B", image: "" },
        { name: "스킬 이름 4", sub: "보조 젬 A · B", image: "" }
      ]
    },
    {
      id: "flow", nav: "콤보", type: "steps", dwell: 4,
      title: "전투 흐름",
      items: [
        { title: "1. 시작", text: "예시 문장. 첫 번째 스킬로 진입합니다.", image: "" },
        { title: "2. 연계", text: "예시 문장. 두 번째 스킬로 이어 붙입니다.", image: "" },
        { title: "3. 마무리", text: "예시 문장. 세 번째 스킬로 끝냅니다.", image: "" }
      ]
    },
    {
      id: "gear", nav: "장비", type: "cards", dwell: 6,
      title: "장비",
      subtitle: "착용 순서대로.",
      items: [
        { name: "장비 이름 1", sub: "핵심 옵션 요약", image: "" },
        { name: "장비 이름 2", sub: "핵심 옵션 요약", image: "" },
        { name: "장비 이름 3", sub: "핵심 옵션 요약", image: "" }
      ]
    },
    {
      id: "why", nav: "설명", type: "text", dwell: 6,
      text: "이 자리에는 영상에서 말할 한 문장을 크게 보여 줍니다."
    },
    {
      id: "specs", nav: "사양", type: "specs", dwell: 5,
      title: "사양",
      rows: [
        ["클래스", "예시"],
        ["전직", "예시"],
        ["난이도", "예시"],
        ["플레이 스타일", "예시"]
      ]
    },
    {
      id: "end", nav: "마무리", type: "ending", dwell: 4,
      title: "끝.",
      subtitle: "구독과 좋아요는 큰 힘이 됩니다."
    }
  ]
};

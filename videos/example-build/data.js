/*
 * 빌드 데이터. 이 파일만 바꾸면 페이지 내용이 바뀝니다. 아래는 전부 "예시"입니다.
 * image 는 assets/ 아래 경로(예: "assets/skills/xxx.webp"). 비워 두면 자리표시 도형.
 * accent: 섹션 강조색 gold | blue | green | orange | red | purple | pink (애플 시스템 컬러)
 * dwell: 챕터별 멈춤 모드에서 머무는 초(고정 섹션은 단계마다)
 *
 * type 목록
 *  일반(스크롤하면 등장)
 *   hero      eyebrow, title, subtitle, image
 *   marquee   title, rows:[[…],[…]]            — 두 줄 키워드가 반대로 흐름
 *   statband  title, stats:[{value,unit,label}] — 큰 숫자 카운트업
 *   bars      title, items:[{label,value,text}] — 막대가 차오름
 *   cards     title, subtitle, items:[{name,sub,image}] — 카드 4방향 등장
 *   bento     title, items:[{name,sub,image,size:"lg|wide|tall|sm"}] — 크기 다른 타일
 *   (cards·hscroll 의 item은 게임 툴팁 모양: {name, base, rarity:normal|magic|rare|unique|gem|currency, props:[[이름,값]], mods:[…], flavor, frame:node1|node2|keystone|hidden, image})
 *   text      text                             — 큰 문장 확대 등장
 *   specs     title, rows:[[항목,값]]           — 좌우 번갈아 등장
 *   ending    title, subtitle
 *  고정(화면에 붙잡고 스크롤 진행도로 연출)
 *   equip     title, items:[{slot:weapon1|weapon2|helm|body|belt|gloves|boots|ring1|ring2|amulet, slotLabel, name, base, rarity, props, mods, flavor, image}] — 장비창 슬롯을 하나씩 밝히며 툴팁 표시
 *   steps     title, items:[{title,text,image}]  — 단계 전환
 *   feature   title, items:[{title,text,image}]  — 왼쪽 목록 + 오른쪽 화면
 *   timeline  title, items:[{time,title,text}]   — 선이 그려지며 순서대로
 *   wordlight text, screens, stops               — 단어가 하나씩 켜짐
 *   hscroll   title, items:[{name,sub,image}]    — 세로 스크롤이 가로 이동
 *   zoomhero  title, subtitle, image             — 작은 상자가 전체 화면으로 확대
 *   compare   title, before:{label,image}, after:{label,image} — 닦아 내듯 전후 비교
 */
window.BUILD = {
  siteTitle: "성빈 PoE 하드코어",
  title: "예시 빌드 상세 페이지",
  sections: [
    { id: "intro", nav: "소개", type: "hero", dwell: 5, accent: "gold",
      eyebrow: "예시 · 하드코어 빌드", title: "빌드 이름", subtitle: "한 줄로 말하는 이 빌드의 핵심.", image: "" },

    { id: "keywords", type: "marquee", dwell: 4, accent: "blue",
      title: "이 빌드를 이루는 것들",
      rows: [["스킬 A", "스킬 B", "스킬 C", "스킬 D", "스킬 E"], ["보조 젬 1", "보조 젬 2", "보조 젬 3", "보조 젬 4", "보조 젬 5"]] },

    { id: "zoom", nav: "개요", type: "zoomhero", dwell: 4, accent: "purple",
      title: "하나의 빌드, 하나의 이야기", subtitle: "작은 화면이 커지며 영상의 첫 장면이 됩니다.", image: "" },

    { id: "numbers", nav: "수치", type: "statband", dwell: 5, accent: "green",
      title: "숫자로 보는 빌드",
      stats: [{ value: 6200, unit: "", label: "최대 생명력 (예시)" }, { value: 75, unit: "%", label: "저항 (예시)" }, { value: 12, unit: "초", label: "보스 처치 (예시)" }] },

    { id: "resist", type: "bars", dwell: 5, accent: "orange",
      title: "방어 구성",
      items: [{ label: "화염 저항", value: 75, text: "75%", color: "#e0402f" }, { label: "냉기 저항", value: 75, text: "75%", color: "#5db8ff" }, { label: "번개 저항", value: 75, text: "75%", color: "#ffd84a" }, { label: "혼돈 저항", value: 40, text: "40%", color: "#d02090" }] },

    { id: "skills", nav: "스킬", type: "hscroll", dwell: 3, accent: "blue",
      title: "핵심 스킬",
      rarity: "gem",
      items: [
        { name: "스킬 이름 1", base: "", rarity: "gem", frame: "node1", props: [["레벨", "20"], ["마나 소모", "예시"]], mods: ["보조 젬 A", "보조 젬 B", "보조 젬 C"], image: "" },
        { name: "스킬 이름 2", rarity: "gem", frame: "node1", props: [["레벨", "20"]], mods: ["보조 젬 A", "보조 젬 B"], image: "" },
        { name: "스킬 이름 3", rarity: "gem", frame: "keystone", props: [["레벨", "18"]], mods: ["보조 젬 A", "보조 젬 B"], image: "" },
        { name: "스킬 이름 4", rarity: "gem", frame: "node2", props: [["레벨", "18"]], mods: ["보조 젬 A"], image: "" }
      ] },

    { id: "flow", nav: "콤보", type: "feature", dwell: 4, accent: "blue",
      title: "전투 흐름",
      items: [{ title: "시작", text: "예시 문장. 첫 번째 스킬로 진입합니다.", image: "" }, { title: "연계", text: "예시 문장. 두 번째 스킬로 이어 붙입니다.", image: "" }, { title: "마무리", text: "예시 문장. 세 번째 스킬로 끝냅니다.", image: "" }] },

    { id: "gear", nav: "장비", type: "equip", dwell: 4, accent: "gold",
      title: "장비",
      items: [
        { slot: "weapon1", slotLabel: "무기", name: "유니크 무기 이름", base: "무기 베이스", rarity: "unique", props: [["물리 피해", "예시"], ["공격 속도", "예시"]], mods: ["핵심 옵션 1", "핵심 옵션 2", "핵심 옵션 3"], flavor: "플레이버 문구 예시." },
        { slot: "helm", slotLabel: "투구", name: "희귀 투구 이름", base: "투구 베이스", rarity: "rare", props: [["방어도", "예시"]], mods: ["+생명력", "+저항", "+저항"] },
        { slot: "body", slotLabel: "갑옷", name: "유니크 갑옷 이름", base: "갑옷 베이스", rarity: "unique", props: [["방어도", "예시"]], mods: ["핵심 옵션 1", "핵심 옵션 2"], flavor: "플레이버 문구 예시." },
        { slot: "gloves", slotLabel: "장갑", name: "희귀 장갑 이름", base: "장갑 베이스", rarity: "rare", mods: ["+생명력", "+저항"] },
        { slot: "boots", slotLabel: "장화", name: "희귀 장화 이름", base: "장화 베이스", rarity: "rare", mods: ["이동 속도", "+저항"] },
        { slot: "belt", slotLabel: "허리띠", name: "유니크 허리띠", base: "허리띠 베이스", rarity: "unique", mods: ["핵심 옵션"] },
        { slot: "amulet", slotLabel: "목걸이", name: "희귀 목걸이", base: "목걸이 베이스", rarity: "rare", mods: ["+영혼", "+능력치"] },
        { slot: "ring1", slotLabel: "반지", name: "희귀 반지", base: "반지 베이스", rarity: "rare", mods: ["+생명력", "+저항"] }
      ] },

    { id: "story", type: "wordlight", dwell: 4, accent: "blue", screens: 3, stops: 3,
      text: "이 자리에는 영상에서 말할 한 문장이 있고 말하는 속도에 맞춰 단어가 하나씩 밝아집니다" },

    { id: "ver", nav: "비교", type: "compare", dwell: 3, accent: "green",
      title: "변경 전과 후",
      before: { label: "변경 전", image: "" }, after: { label: "변경 후", image: "" } },

    { id: "levels", nav: "성장", type: "timeline", dwell: 3, accent: "purple",
      title: "성장 순서",
      items: [{ time: "레벨 1", title: "시작", text: "예시 문장." }, { time: "레벨 30", title: "전직", text: "예시 문장." }, { time: "레벨 60", title: "완성형", text: "예시 문장." }, { time: "레벨 90", title: "엔드 콘텐츠", text: "예시 문장." }] },

    { id: "why", type: "text", dwell: 6, accent: "orange", text: "큰 문장 한 줄로 영상의 핵심을 다시 짚습니다." },

    { id: "specs", nav: "사양", type: "specs", dwell: 5, accent: "blue",
      title: "사양",
      rows: [["클래스", "예시"], ["전직", "예시"], ["난이도", "예시"], ["플레이 스타일", "예시"]] },

    { id: "end", nav: "마무리", type: "ending", dwell: 4, accent: "red",
      title: "끝.", subtitle: "구독과 좋아요는 큰 힘이 됩니다." }
  ]
};

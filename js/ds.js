/* 디자인 시스템 페이지: 토큰은 CSS에서 읽고, 컴포넌트는 공용 함수(window.UI)로 그린다. 여기엔 별도 값이 거의 없다. */
(function () {
  const VERSION = "0.1.0";
  const LOG = [
    ["0.1.0", "2026-12-08", "토큰 분리(css/tokens.css), 공용 컴포넌트(js/components.js), 이 페이지 신설. 섹션 패턴 17종, PoE 스킨(등급 툴팁·노드 프레임·장비창), Apple 문법(스크롤 연출·3줄 제목)."]
  ];
  const { esc, tip, nodeIcon } = window.UI;
  const root = getComputedStyle(document.documentElement);
  const val = (n) => root.getPropertyValue(n).trim();
  document.getElementById("ver").textContent = "v" + VERSION;
  document.getElementById("ver2").textContent = "v" + VERSION;
  document.getElementById("log").innerHTML = LOG.map((l) => `<li><b>v${l[0]}<br><span class="mut">${l[1]}</span></b><span>${esc(l[2])}</span></li>`).join("");

  /* 색 스와치 */
  const sw = (id, items) => (document.getElementById(id).innerHTML = items.map(([n, label]) => `<div class="sw" data-n="${n}" title="클릭하면 변수 이름 복사"><i style="background:var(${n})"></i><span>${label}</span><small>${n}<br>${val(n)}</small></div>`).join(""));
  sw("sw-base", [["--bg", "배경"], ["--bg2", "배경 2(교대 면)"], ["--card", "카드"], ["--line", "선"], ["--fg", "본문 글자"], ["--mut", "부연 글자"], ["--gold", "제목 금색"], ["--gold2", "눈썹·장식 금색"]]);
  sw("sw-rarity", [["--c-normal", "normal"], ["--c-magic", "magic"], ["--c-rare", "rare"], ["--c-unique", "unique"], ["--c-gem", "gem"], ["--c-currency", "currency"]]);
  sw("sw-sys", [["--sys-blue", "시스템 파랑"], ["--sys-cyan", "시스템 청록"], ["--sys-green", "시스템 초록"], ["--sys-orange", "시스템 주황"], ["--sys-red", "시스템 빨강(경고)"]]);
  const accs = ["gold", "blue", "green", "orange", "red", "purple", "pink"];
  document.getElementById("sw-acc").innerHTML = accs.map((a) => `<div class="sw" data-acc="${a}" data-n='accent: "${a}"' title="클릭하면 data.js 값 복사"><i style="background:linear-gradient(90deg,var(--acc),var(--acc2))"></i><span>accent: ${a}</span><small>--acc / --acc2</small></div>`).join("");
  document.addEventListener("click", (e) => {
    const s = e.target.closest(".sw"); if (!s) return;
    navigator.clipboard?.writeText(s.dataset.n);
    s.style.borderColor = "var(--gold)"; setTimeout(() => (s.style.borderColor = ""), 700);
  });

  /* 모서리·간격 */
  document.getElementById("demo-radius").innerHTML = [["--r-xs", "xs"], ["--r-sm", "sm"], ["--r-md", "md"], ["--r-lg", "lg"], ["--r-pill", "pill"]].map(([n, l]) => `<div class="cell"><div class="box" style="border-radius:var(${n})">${l}</div>${n}<br>${val(n)}</div>`).join("");
  document.getElementById("demo-space").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<div class="cell"><div class="sp" style="width:var(--sp-${i})"></div>--sp-${i}<br>${val("--sp-" + i)}</div>`).join("");

  /* 컴포넌트: 툴팁 6종 */
  const T = [
    { name: "Normal 아이템", rarity: "normal", props: [["방어도", "120"]], mods: ["기본 옵션"] },
    { name: "Magic 아이템", rarity: "magic", props: [["물리 피해", "12–30"]], mods: ["+생명력", "+저항"] },
    { name: "Rare 장비 이름", base: "장비 베이스", rarity: "rare", props: [["방어도", "340"]], mods: ["+생명력", "+저항", "+저항"] },
    { name: "Unique 장비 이름", base: "장비 베이스", rarity: "unique", props: [["방어도", "540"]], mods: ["핵심 옵션 1", "핵심 옵션 2"], flavor: "플레이버 문구 예시." },
    { name: "스킬 젬", rarity: "gem", frame: "node1", props: [["레벨", "20"], ["마나 소모", "예시"]], mods: ["보조 젬 A", "보조 젬 B"] },
    { name: "화폐", rarity: "currency", frame: "node2", props: [["스택", "20"]], mods: ["설명 문구"] }
  ];
  document.getElementById("demo-tips").innerHTML = T.map((t) => `<div>${tip(t)}</div>`).join("");
  document.getElementById("demo-nodes").innerHTML = [["node1", "node1 스킬"], ["keystone", "keystone 핵심"], ["node2", "node2 일반"], ["hidden", "hidden 숨김"]].map(([f, l]) => `<div class="cell">${nodeIcon({ frame: f })}${l}</div>`).join("");
  document.getElementById("demo-chips").innerHTML = `<button class="chip on">전체</button><button class="chip">듀얼리스트</button><button class="chip">캠페인</button><a class="top-r" href="#">디자인 시스템</a><span style="padding:3px 9px;border-radius:5px;font-size:12px;font-weight:600;background:var(--gold);color:#1a1208">준비 중</span><span style="padding:3px 8px;border-radius:5px;font-size:12px;font-weight:600;background:rgba(0,0,0,.82);color:#fff">11:02</span>`;
  document.getElementById("demo-bars").innerHTML = `<div class="bar-list">` + [["화염 저항", 75, "#e0402f"], ["냉기 저항", 75, "#5db8ff"], ["번개 저항", 75, "#ffd84a"], ["혼돈 저항", 40, "#d02090"]].map(([l, v, c]) => `<div class="bar in" style="--bc:${c}"><div class="bar-head"><span>${l}</span><b>${v}%</b></div><div class="bar-bg"><i style="--v:${v}%"></i></div></div>`).join("") + `</div>`;
  document.getElementById("demo-stat").innerHTML = `<div class="stats"><div class="stat"><div class="num">6,200</div><span class="unit"></span><p>최대 생명력</p></div><div class="stat"><div class="num">75</div><span class="unit">%</span><p>저항</p></div><div class="stat"><div class="num">12</div><span class="unit">초</span><p>보스 처치</p></div></div>`;
  document.getElementById("demo-vcard").innerHTML = `<a class="vcard" href="../"><div class="th"><div class="gen"><i></i><span>영상 제목이 여기에 들어갑니다</span></div><em class="len">11:02</em></div><div class="meta"><i class="ava"></i><div><h3>영상 제목이 여기에 들어갑니다</h3><p>클래스 · 분류</p><p>2026.12.08 · 오늘</p></div></div></a>`;

  /* 섹션 패턴 표 */
  const P = [
    ["hero", "첫 화면", "eyebrow, title, subtitle, image", "스크롤하면 작아지며 흐려짐. 이미지는 엔드게임 프레임 안", "intro"],
    ["marquee", "키워드 나열", "title, rows[[…],[…]]", "두 줄이 반대로 흐름(자동)", "keywords"],
    ["zoomhero", "핵심 장면 확대", "title, subtitle, image", "작은 상자가 전체 화면으로 확대(0~60%), 제목은 뒤에 등장", "zoom"],
    ["statband", "큰 숫자", "title, stats[{value,unit,label}]", "카운트업 1.4초", "numbers"],
    ["bars", "수치 막대", "title, items[{label,value,text,color}]", "막대가 차오름 1.6초", "resist"],
    ["cards", "툴팁 카드 격자", "title, items[tip], rarity", "4방향 번갈아 등장, 90ms 간격", null],
    ["bento", "크기 다른 타일", "title, items[{name,sub,image,size}]", "방향별 등장, 이미지 1.18→1 확대", null],
    ["hscroll", "가로로 훑기", "title, items[tip]", "세로 스크롤이 가로 이동(고정)", "skills"],
    ["steps", "단계 전환", "title, items[{title,text,image}]", "스크롤 진행도로 단계 교체(고정)", null],
    ["feature", "목록 + 큰 화면", "title, items[{title,text,image}]", "왼쪽 항목 활성, 오른쪽 패널 교체(고정)", "flow"],
    ["equip", "장비창", "title, items[{slot,name,rarity,props,mods}]", "슬롯을 하나씩 밝히며 툴팁 교체(고정)", "gear"],
    ["wordlight", "단어 점등", "text, screens, stops", "단어가 진행도에 따라 하나씩 켜짐(고정)", "story"],
    ["compare", "전후 비교", "title, before, after", "닦아 내듯 전환(고정)", "ver"],
    ["timeline", "시간 순서", "title, items[{time,title,text}]", "선이 그려지며 노드가 켜짐(고정)", "levels"],
    ["text", "큰 문장", "text", "확대되며 등장", "why"],
    ["specs", "사양표", "title, rows[[항목,값]]", "좌우 번갈아 등장", "specs"],
    ["ending", "마무리", "title, subtitle", "등장", "end"]
  ];
  document.getElementById("pattern-table").innerHTML = `<tr><th>type</th><th>용도</th><th>데이터 필드</th><th>모션</th><th>예시</th></tr>` + P.map(([t, u, f, m, id]) => `<tr><td><code>${t}</code></td><td>${u}</td><td><code>${esc(f)}</code></td><td>${m}</td><td>${id ? `<a href="../videos/example-build/#${id}">보기 →</a>` : `<span class="mut">type만 바꿔 사용</span>`}</td></tr>`).join("");

  /* 모션 데모 */
  const play = () => document.querySelectorAll(".mbox").forEach((b) => { b.classList.remove("go"); void b.offsetWidth; setTimeout(() => b.classList.add("go"), 30); });
  document.getElementById("play-motion").onclick = play; setTimeout(play, 400);


  /* 에셋 라이브러리: assets/poe2/index.json 을 읽어 검색·분류로 보여 준다 */
  (async function () {
    const grid = document.getElementById("as-grid"); if (!grid) return;
    let IDX; try { IDX = await (await fetch("../assets/poe2/index.json")).json(); } catch (e) { document.getElementById("as-status").textContent = "에셋 색인을 불러오지 못했습니다(assets/poe2/index.json)."; return; }
    const NAMES = { "skill-gems": "스킬 젬", "support-gems": "보조 젬", "spirit-gems": "정신력 젬", "lineage-gems": "혈통 젬", uniques: "고유 아이템", bases: "장비 베이스", currency: "화폐", augments: "증강물", "boss-cards": "보스 카드", monsters: "고유 몬스터", "class-art": "클래스 일러스트", classes: "클래스", ascendancy: "전직 패시브", passives: "패시브 노드", areas: "지역", "npc-faces": "NPC 얼굴", "quest-rewards": "퀘스트 보상", "quest-items": "퀘스트 아이템", "ui-icons": "UI 아이콘", "ui-frames": "UI 프레임", waystones: "경로석" };
    document.getElementById("as-count").textContent = IDX.count.toLocaleString("ko-KR") + "장";
    const cats = Object.keys(IDX.cats); let cat = "all", shown = 0; const PAGE = 120; let list = [];
    const chips = document.getElementById("as-chips"), q = document.getElementById("as-q"), more = document.getElementById("as-more");
    chips.innerHTML = `<button class="chip on" data-c="all">전체</button>` + cats.map((c) => `<button class="chip" data-c="${c}">${NAMES[c] || c} ${IDX.cats[c].length.toLocaleString("ko-KR")}</button>`).join("");
    const enc = (p) => p.split("/").map(encodeURIComponent).join("/");
    const norm = (s) => s.normalize("NFC").toLowerCase().replace(/\s+/g, "");
    function build() {
      const s = norm(q.value.trim()); list = [];
      for (const c of cats) { if (cat !== "all" && c !== cat) continue; for (const it of IDX.cats[c]) if (!s || norm(it[0]).includes(s)) list.push([c, it]); }
      shown = 0; grid.innerHTML = ""; draw();
    }
    function draw() {
      const part = list.slice(shown, shown + PAGE); shown += part.length;
      grid.insertAdjacentHTML("beforeend", part.map(([c, it]) => `<div class="as-item" data-p="assets/poe2/${esc(it[1])}" title="${esc(it[0])} · ${it[2]}×${it[3]}"><div><img loading="lazy" src="../assets/poe2/${enc(it[1])}" alt=""></div><span>${esc(it[0].split("/").pop())}</span></div>`).join(""));
      document.getElementById("as-status").textContent = `${list.length.toLocaleString("ko-KR")}장 중 ${shown.toLocaleString("ko-KR")}장 표시`; more.hidden = shown >= list.length;
    }
    chips.onclick = (e) => { const b = e.target.closest(".chip"); if (!b) return; cat = b.dataset.c; chips.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b)); build(); };
    let t; q.oninput = () => { clearTimeout(t); t = setTimeout(build, 150); }; more.onclick = draw;
    grid.onclick = (e) => { const it = e.target.closest(".as-item"); if (!it) return; navigator.clipboard?.writeText(it.dataset.p); it.style.borderColor = "var(--gold)"; setTimeout(() => (it.style.borderColor = ""), 700); };
    build();
  })();

  /* 목차 + 스크롤 위치 표시 */
  const secs = [...document.querySelectorAll("[data-toc]")];
  const toc = document.getElementById("toc");
  toc.innerHTML = secs.map((s) => `<a href="#${s.id}">${s.dataset.toc}</a>`).join("");
  const links = [...toc.querySelectorAll("a")];
  const spy = () => { let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; }); links.forEach((a, i) => a.classList.toggle("on", i === cur)); };
  addEventListener("scroll", spy, { passive: true }); spy();
})();

/*
 * data.js 의 BUILD 로 페이지를 그린다.
 * 일반 섹션(.sec): 스크롤하면 등장(.reveal)
 * 고정 섹션(.pin): 화면에 붙잡아 두고 스크롤 진행도(0~1)로 연출 — steps/feature/timeline(단계형), wordlight/hscroll/zoomhero/compare(연속형)
 */
(function () {
  const B = window.BUILD;
  const app = document.getElementById("app");
  document.getElementById("navTitle").textContent = "← " + B.siteTitle;
  document.title = (B.title ? B.title + " · " : "") + B.siteTitle;

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const img = (src, cls) => src ? `<img class="${cls}" src="${esc(src)}" alt="" loading="eager">` : `<div class="${cls} ph" aria-hidden="true"></div>`;
  const attrs = (s, extra = "") => `id="${s.id}" data-dwell="${s.dwell || 4}" data-acc="${s.accent || "blue"}" ${extra}`;
  const FROM = ["up", "left", "right", "zoom"];
  const RAR = ["normal", "magic", "rare", "unique", "gem", "currency"];
  const divider = '<div class="divider" aria-hidden="true"></div>';
  /* 게임 아이템 툴팁 모양: 제목줄(3조각) + 속성 + 옵션. it = {name, base|sub, rarity, props:[[이름,값]], mods:[…], flavor, image, frame} */
  const tip = (it, o = {}) => {
    const r = RAR.includes(it.rarity) ? it.rarity : (o.rarity || "unique");
    const dbl = r === "rare" || r === "unique";
    const base = it.base ?? it.sub ?? "";
    const props = (it.props || []).map((p) => `<p class="tp"><span>${esc(p[0])}</span> <b>${esc(p[1])}</b></p>`).join("");
    const mods = (it.mods || []).map((m) => `<p class="tm">${esc(m)}</p>`).join("");
    const body = props || mods || it.flavor ? `${props}${props && mods ? `<i class="tsep"></i>` : ""}${mods}${it.flavor ? `<p class="tf">${esc(it.flavor)}</p>` : ""}` : `<p class="tm">${esc(it.sub || "")}</p>`;
    return `<div class="tip r-${r}${dbl ? " dbl" : ""}">
      <div class="tip-h"><i class="hl"></i><div class="hm"><b>${esc(it.name || it.title)}</b>${dbl && base ? `<span>${esc(base)}</span>` : ""}</div><i class="hr"></i></div>
      <div class="tip-b">${o.noimg ? "" : `<div class="tip-icon">${nodeIcon(it)}</div>`}${body}</div>
    </div>`;
  };
  const nodeIcon = (it) => `<div class="node f-${it.frame || "node1"}">${it.image ? `<img src="${esc(it.image)}" alt="">` : `<span class="ph-i"></span>`}</div>`;

  /* 인벤토리 패널(970×754) 안 슬롯 위치 x,y,w,h */
  const SLOT = { weapon1: [104, 80, 152, 308], weapon2: [716, 80, 152, 308], helm: [408, 60, 152, 152], body: [408, 236, 152, 228], amulet: [600, 216, 76, 76], ring1: [296, 316, 72, 72], ring2: [600, 316, 76, 72], gloves: [216, 412, 152, 152], boots: [600, 412, 152, 152], belt: [408, 488, 152, 76] };

  const R = {
    hero: (s) => `
      <section class="sec hero" ${attrs(s)}>
        <div class="hero-inner">
          <p class="eyebrow">${esc(s.eyebrow)}</p>
          <h1>${esc(s.title)}</h1>
          <p class="lead">${esc(s.subtitle)}</p>
          <div class="hero-frame"><div class="hero-win">${s.image ? `<img src="${esc(s.image)}" alt="">` : `<div class="ph-win"></div>`}</div></div>
        </div>
      </section>`,

    marquee: (s) => {
      const row = (items, dir) => `<div class="mq-row ${dir}"><div class="mq-track">${[...items, ...items, ...items, ...items].map((t) => `<span>${esc(t)}</span>`).join("")}</div></div>`;
      return `<section class="sec marquee" ${attrs(s)}>${s.title ? `<h2 class="reveal">${esc(s.title)}</h2>${divider}` : ""}${row(s.rows[0], "fwd")}${row(s.rows[1] || s.rows[0], "rev")}</section>`;
    },

    statband: (s) => `
      <section class="sec band" ${attrs(s)}>
        <h2 class="reveal">${esc(s.title)}</h2>${divider}
        <div class="stats">
          ${s.stats.map((t, i) => `<div class="stat reveal" style="--d:${i * 120}ms"><div class="num" data-to="${t.value}">0</div><span class="unit">${esc(t.unit)}</span><p>${esc(t.label)}</p></div>`).join("")}
        </div>
      </section>`,

    bars: (s) => `
      <section class="sec bars" ${attrs(s)}>
        <h2 class="reveal">${esc(s.title)}</h2>${divider}
        <div class="bar-list">
          ${s.items.map((b, i) => `<div class="bar reveal" style="--d:${i * 110}ms;--bc:${b.color || "var(--acc)"}"><div class="bar-head"><span>${esc(b.label)}</span><b>${esc(b.text ?? b.value + "%")}</b></div><div class="bar-bg"><i style="--v:${b.value}%"></i></div></div>`).join("")}
        </div>
      </section>`,

    cards: (s) => `
      <section class="sec cards" ${attrs(s)}>
        <h2 class="reveal">${esc(s.title)}</h2>${divider}
        ${s.subtitle ? `<p class="lead reveal">${esc(s.subtitle)}</p>` : ""}
        <div class="grid">
          ${s.items.map((it, i) => `<article class="card reveal from-${FROM[i % 4]}" style="--d:${i * 90}ms">${tip(it, { rarity: s.rarity })}</article>`).join("")}
        </div>
      </section>`,

    bento: (s) => `
      <section class="sec bento" ${attrs(s)}>
        <h2 class="reveal">${esc(s.title)}</h2>${divider}
        <div class="bento-grid">
          ${s.items.map((it, i) => `<article class="tile t-${it.size || "sm"} reveal from-${FROM[(i + 1) % 4]}" style="--d:${i * 80}ms">${img(it.image, "tile-img")}<div class="tile-txt"><h3>${esc(it.name)}</h3><p>${esc(it.sub)}</p></div></article>`).join("")}
        </div>
      </section>`,

    steps: (s) => `
      <section class="sec pin steps" ${attrs(s, `data-pin="discrete" data-n="${s.items.length}" style="--screens:${s.items.length + 1}"`)}>
        <div class="pin-sticky">
          <h2 class="pin-title">${esc(s.title)}</h2>
          <div class="steps-stage">
            ${s.items.map((it, i) => `<div class="step${i === 0 ? " on" : ""}">${img(it.image, "step-img")}<h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`).join("")}
          </div>
          <div class="dots">${s.items.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div>
        </div>
      </section>`,

    feature: (s) => `
      <section class="sec pin feature" ${attrs(s, `data-pin="discrete" data-n="${s.items.length}" style="--screens:${s.items.length + 1}"`)}>
        <div class="pin-sticky">
          <div class="ft-left">
            <h2>${esc(s.title)}</h2>
            <ol>${s.items.map((it, i) => `<li class="${i === 0 ? "on" : ""}"><b>${esc(it.title)}</b><span>${esc(it.text)}</span><i></i></li>`).join("")}</ol>
          </div>
          <div class="ft-right">
            ${s.items.map((it, i) => `<div class="ft-panel${i === 0 ? " on" : ""}">${img(it.image, "ft-img")}<em>${String(i + 1).padStart(2, "0")}</em></div>`).join("")}
          </div>
        </div>
      </section>`,

    timeline: (s) => `
      <section class="sec pin timeline" ${attrs(s, `data-pin="discrete" data-n="${s.items.length}" style="--screens:${s.items.length + 1}"`)}>
        <div class="pin-sticky">
          <h2 class="pin-title">${esc(s.title)}</h2>
          <div class="tl">
            <div class="tl-line"><i></i></div>
            ${s.items.map((it, i) => `<div class="tl-item ${i % 2 ? "r" : "l"}"><i class="tl-node"></i><time>${esc(it.time)}</time><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`).join("")}
          </div>
        </div>
      </section>`,

    wordlight: (s) => `
      <section class="sec pin wordlight" ${attrs(s, `data-pin="progressive" data-n="${s.stops || 3}" style="--screens:${s.screens || 3}"`)}>
        <div class="pin-sticky"><p>${esc(s.text).split(/\s+/).map((w) => `<span>${w}</span>`).join(" ")}</p></div>
      </section>`,

    hscroll: (s) => `
      <section class="sec pin hscroll" ${attrs(s, `data-pin="progressive" data-n="${s.items.length}" style="--screens:${Math.max(3, s.items.length)}"`)}>
        <div class="pin-sticky">
          <h2 class="pin-title">${esc(s.title)}</h2>
          <div class="hs-track">
            ${s.items.map((it, i) => `<article class="hs-card"><span class="hs-no">${String(i + 1).padStart(2, "0")}</span>${tip(it, { rarity: s.rarity })}</article>`).join("")}
          </div>
        </div>
      </section>`,

    zoomhero: (s) => `
      <section class="sec pin zoomhero" ${attrs(s, `data-pin="progressive" data-n="2" style="--screens:3"`)}>
        <div class="pin-sticky">
          <div class="zh-box">${s.image ? `<img src="${esc(s.image)}" alt="">` : `<div class="zh-ph ph"></div>`}
            <div class="zh-cap"><h2>${esc(s.title)}</h2><p>${esc(s.subtitle)}</p></div>
          </div>
        </div>
      </section>`,

    compare: (s) => `
      <section class="sec pin compare" ${attrs(s, `data-pin="progressive" data-n="2" style="--screens:3"`)}>
        <div class="pin-sticky">
          <h2 class="pin-title">${esc(s.title)}</h2>
          <div class="cmp">
            <div class="cmp-layer after">${img(s.after.image, "cmp-img")}<b>${esc(s.after.label)}</b></div>
            <div class="cmp-layer before">${img(s.before.image, "cmp-img")}<b>${esc(s.before.label)}</b></div>
            <div class="cmp-bar"></div>
          </div>
        </div>
      </section>`,

    equip: (s) => `
      <section class="sec pin equip" ${attrs(s, `data-pin="discrete" data-n="${s.items.length}" style="--screens:${s.items.length + 1}"`)}>
        <div class="pin-sticky">
          <div class="eq-panel">
            <img class="eq-bg" src="${window.ROOT || ""}assets/ui/inventory.webp" alt="">
            ${s.items.map((it, i) => { const sl = SLOT[it.slot] || SLOT.helm; return `<div class="eq-slot${i === 0 ? " on" : ""} r-${it.rarity || "unique"}" style="left:${sl[0] / 9.7}%;top:${sl[1] / 7.54}%;width:${sl[2] / 9.7}%;height:${sl[3] / 7.54}%">${it.image ? `<img src="${esc(it.image)}" alt="">` : `<span>${esc(it.slotLabel || it.slot || "")}</span>`}</div>`; }).join("")}
          </div>
          <div class="eq-tips">
            <h2 class="eq-title">${esc(s.title)}</h2>
            <div class="eq-stack">${s.items.map((it, i) => `<div class="eq-tip${i === 0 ? " on" : ""}">${tip(it, { noimg: true })}</div>`).join("")}</div>
          </div>
        </div>
      </section>`,

    text: (s) => `
      <section class="sec bigtext" ${attrs(s)}><p class="reveal from-zoom">${esc(s.text)}</p></section>`,

    specs: (s) => `
      <section class="sec specs" ${attrs(s)}>
        <h2 class="reveal">${esc(s.title)}</h2>${divider}
        <dl>${s.rows.map((r, i) => `<div class="reveal from-${i % 2 ? "right" : "left"}" style="--d:${i * 70}ms"><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>
      </section>`,

    ending: (s) => `
      <section class="sec ending" ${attrs(s)}>
        <h2 class="reveal">${esc(s.title)}</h2>${divider}
        <p class="lead reveal">${esc(s.subtitle)}</p>
      </section>`
  };

  app.innerHTML = B.sections.map((s) => (R[s.type] || (() => ""))(s)).join("");
  document.getElementById("navLinks").innerHTML = B.sections.filter((s) => s.nav).map((s) => `<a href="#${s.id}">${esc(s.nav)}</a>`).join("");

  /* 등장 */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); countUp(e.target); } }), { threshold: 0.22 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  function countUp(root) {
    root.querySelectorAll(".num").forEach((n) => {
      if (n.dataset.done) return; n.dataset.done = 1;
      const to = +n.dataset.to, t0 = performance.now(), dur = 1400;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); n.textContent = Math.round(to * e).toLocaleString("ko-KR"); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }

  /* 고정 섹션 진행도 */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const upd = {
    steps(sec, p) { const i = Math.min(+sec.dataset.n - 1, Math.floor(p * +sec.dataset.n)); sec.querySelectorAll(".step").forEach((e, k) => e.classList.toggle("on", k === i)); sec.querySelectorAll(".dots i").forEach((e, k) => e.classList.toggle("on", k === i)); },
    feature(sec, p) {
      const n = +sec.dataset.n, i = Math.min(n - 1, Math.floor(p * n)), local = p * n - i;
      sec.querySelectorAll(".ft-left li").forEach((e, k) => { e.classList.toggle("on", k === i); e.querySelector("i").style.transform = `scaleX(${k < i ? 1 : k === i ? local : 0})`; });
      sec.querySelectorAll(".ft-panel").forEach((e, k) => e.classList.toggle("on", k === i));
    },
    timeline(sec, p) {
      const n = +sec.dataset.n; sec.querySelector(".tl-line i").style.transform = `scaleY(${clamp(p * 1.05)})`;
      sec.querySelectorAll(".tl-item").forEach((e, k) => e.classList.toggle("on", p >= (k + 0.2) / n));
    },
    equip(sec, p) {
      const i = Math.min(+sec.dataset.n - 1, Math.floor(p * +sec.dataset.n));
      sec.querySelectorAll(".eq-slot").forEach((e, k) => e.classList.toggle("on", k === i));
      sec.querySelectorAll(".eq-tip").forEach((e, k) => e.classList.toggle("on", k === i));
    },
    wordlight(sec, p) {
      const w = sec.querySelectorAll("span"), c = clamp((p - 0.05) / 0.8) * w.length;
      w.forEach((e, k) => e.classList.toggle("on", k < c));
    },
    hscroll(sec, p) {
      const tr = sec.querySelector(".hs-track"), max = Math.max(0, tr.scrollWidth - innerWidth + innerWidth * 0.16);
      tr.style.transform = `translateX(${-max * ease(clamp(p / 0.92))}px)`;
    },
    zoomhero(sec, p) {
      const e = ease(clamp(p / 0.6)), box = sec.querySelector(".zh-box");
      box.style.width = 34 + 66 * e + "vw"; box.style.height = 42 + 58 * e + "vh"; box.style.borderRadius = 44 * (1 - e) + "px";
      box.querySelector(".zh-cap").style.opacity = clamp((p - 0.55) / 0.25); box.querySelector(".zh-cap").style.transform = `translateY(${(1 - clamp((p - 0.55) / 0.25)) * 40}px)`;
      const im = box.querySelector("img,.zh-ph"); if (im) im.style.transform = `scale(${1.25 - 0.25 * e})`;
    },
    compare(sec, p) {
      const x = ease(clamp((p - 0.1) / 0.75)) * 100;
      sec.querySelector(".cmp-layer.before").style.clipPath = `inset(0 ${x}% 0 0)`;
      sec.querySelector(".cmp-bar").style.left = 100 - x + "%";
    }
  };
  const pins = [...document.querySelectorAll(".pin")].map((el) => ({ el, kind: [...el.classList].find((c) => upd[c]) }));
  const hero = document.querySelector(".hero-inner");
  const navA = [...document.querySelectorAll(".nav-links a")];
  const secs = [...document.querySelectorAll(".sec")];
  const bar = document.getElementById("progress");

  function onScroll() {
    const y = scrollY, vh = innerHeight;
    if (hero) { const p = clamp(y / (vh * 0.9)); hero.style.transform = `scale(${1 - p * 0.12}) translateY(${p * -30}px)`; hero.style.opacity = String(1 - p * 0.8); }
    pins.forEach(({ el, kind }) => {
      const r = el.getBoundingClientRect(), total = r.height - vh;
      if (r.bottom < -vh || r.top > vh * 2) return;
      upd[kind](el, total > 0 ? clamp(-r.top / total, 0, 0.9999) : 0);
    });
    let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * 0.5) cur = i; });
    navA.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + secs[cur]?.id));
    document.body.dataset.acc = secs[cur]?.dataset.acc || "blue";
    const nav = document.getElementById("nav");
    nav.classList.toggle("solid", y > 40);
    /* 아래로 내리는 중에는 상단바가 위로 올라가고, 위로 올리면 다시 내려온다(맨 위에서는 항상 보임) */
    const dy = y - (onScroll.last ?? y);
    if (y < 60) nav.classList.remove("hide"); else if (dy > 4) nav.classList.add("hide"); else if (dy < -4) nav.classList.remove("hide");
    onScroll.last = y;
    if (bar) bar.style.transform = `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`;
  }
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();
})();

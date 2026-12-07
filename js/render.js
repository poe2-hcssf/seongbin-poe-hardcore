/* data.js 의 BUILD 로 페이지를 그리고, 스크롤에 맞는 연출(등장, 카운트업, sticky 단계, 히어로 축소)을 붙인다. */
(function () {
  const B = window.BUILD;
  const app = document.getElementById("app");
  document.getElementById("navTitle").textContent = B.siteTitle;
  document.title = B.siteTitle + " — 빌드 상세 페이지";

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const img = (src, cls) => src ? `<img class="${cls}" src="${esc(src)}" alt="" loading="eager">` : `<div class="${cls} ph" aria-hidden="true"></div>`;

  const render = {
    hero: (s) => `
      <section class="sec hero" id="${s.id}" data-dwell="${s.dwell || 4}">
        <div class="hero-inner">
          <p class="eyebrow">${esc(s.eyebrow)}</p>
          <h1>${esc(s.title)}</h1>
          <p class="lead">${esc(s.subtitle)}</p>
          ${img(s.image, "hero-img")}
        </div>
      </section>`,
    statband: (s) => `
      <section class="sec band" id="${s.id}" data-dwell="${s.dwell || 4}">
        <h2 class="reveal">${esc(s.title)}</h2>
        <div class="stats">
          ${s.stats.map((t) => `<div class="stat reveal"><div class="num" data-to="${t.value}">0</div><span class="unit">${esc(t.unit)}</span><p>${esc(t.label)}</p></div>`).join("")}
        </div>
      </section>`,
    cards: (s) => `
      <section class="sec cards" id="${s.id}" data-dwell="${s.dwell || 4}">
        <h2 class="reveal">${esc(s.title)}</h2>
        ${s.subtitle ? `<p class="lead reveal">${esc(s.subtitle)}</p>` : ""}
        <div class="grid">
          ${s.items.map((it, i) => `<article class="card reveal" style="--d:${i * 90}ms">${img(it.image, "card-img")}<h3>${esc(it.name)}</h3><p>${esc(it.sub)}</p></article>`).join("")}
        </div>
      </section>`,
    steps: (s) => `
      <section class="sec steps" id="${s.id}" data-dwell="${s.dwell || 4}" data-n="${s.items.length}" style="--n:${s.items.length}">
        <div class="steps-pin">
          <h2>${esc(s.title)}</h2>
          <div class="steps-stage">
            ${s.items.map((it, i) => `<div class="step${i === 0 ? " on" : ""}" data-i="${i}">${img(it.image, "step-img")}<h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`).join("")}
          </div>
          <div class="dots">${s.items.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div>
        </div>
      </section>`,
    text: (s) => `
      <section class="sec bigtext" id="${s.id}" data-dwell="${s.dwell || 4}">
        <p class="reveal">${esc(s.text)}</p>
      </section>`,
    specs: (s) => `
      <section class="sec specs" id="${s.id}" data-dwell="${s.dwell || 4}">
        <h2 class="reveal">${esc(s.title)}</h2>
        <dl class="reveal">${s.rows.map((r) => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>
      </section>`,
    ending: (s) => `
      <section class="sec ending" id="${s.id}" data-dwell="${s.dwell || 4}">
        <h2 class="reveal">${esc(s.title)}</h2>
        <p class="lead reveal">${esc(s.subtitle)}</p>
      </section>`
  };

  app.innerHTML = B.sections.map((s) => (render[s.type] || (() => ""))(s)).join("");
  document.getElementById("navLinks").innerHTML = B.sections.filter((s) => s.nav).map((s) => `<a href="#${s.id}">${esc(s.nav)}</a>`).join("");

  /* 등장 연출 */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); countUp(e.target); } }), { threshold: 0.25 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  function countUp(root) {
    root.querySelectorAll(".num").forEach((n) => {
      if (n.dataset.done) return; n.dataset.done = 1;
      const to = +n.dataset.to, t0 = performance.now(), dur = 1400;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); n.textContent = Math.round(to * e).toLocaleString("ko-KR"); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }

  /* 스크롤 연동: 히어로 축소·흐림 없이 부드럽게, sticky 단계 전환, 현재 섹션 표시 */
  const hero = document.querySelector(".hero-inner");
  const steps = [...document.querySelectorAll(".steps")];
  const navA = [...document.querySelectorAll(".nav-links a")];
  const secs = [...document.querySelectorAll(".sec")];
  function onScroll() {
    const y = scrollY, vh = innerHeight;
    if (hero) { const p = Math.min(1, y / (vh * 0.9)); hero.style.transform = `scale(${1 - p * 0.12}) translateY(${p * -30}px)`; hero.style.opacity = String(1 - p * 0.8); }
    steps.forEach((sec) => {
      const r = sec.getBoundingClientRect(), total = r.height - vh;
      const p = total > 0 ? Math.min(0.9999, Math.max(0, -r.top / total)) : 0;
      const idx = Math.floor(p * +sec.dataset.n);
      sec.querySelectorAll(".step").forEach((el, i) => el.classList.toggle("on", i === idx));
      sec.querySelectorAll(".dots i").forEach((el, i) => el.classList.toggle("on", i === idx));
    });
    let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * 0.5) cur = i; });
    navA.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + secs[cur]?.id));
    document.getElementById("nav").classList.toggle("solid", y > 40);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();

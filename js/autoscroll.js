/*
 * 녹화용 자동 스크롤.
 *  - 챕터별 멈춤: 섹션 맨 위로 부드럽게 이동 → 섹션의 dwell(초)만큼 멈춤 → 다음 섹션. sticky 단계 구간은 단계 수만큼 천천히 내려감.
 *  - 연속 스크롤: 일정 속도(px/s)로 끝까지.
 * 주소 매개변수: ?autoplay=1 (3초 카운트다운 뒤 자동 시작) &mode=chapters|continuous &speed=1 &rec=1 (컨트롤 숨김)
 */
(function () {
  const q = new URLSearchParams(location.search);
  const $ = (id) => document.getElementById(id);
  const hud = $("hud"), btn = $("btnPlay"), sel = $("selMode"), rng = $("rngSpeed"), out = $("outSpeed"), cd = $("countdown");
  let speed = +q.get("speed") || 1, mode = q.get("mode") === "continuous" ? "continuous" : "chapters";
  let running = false, token = 0;
  sel.value = mode; rng.value = speed; out.textContent = speed.toFixed(1) + "×";
  if (q.get("hud") !== "1") hud.classList.add("hidden"); // 방문자에겐 녹화 컨트롤을 숨김 (?hud=1 이거나 H 키로 표시)
  if (q.get("autoplay") === "1") document.body.classList.add("nonav"); // 자동 녹화는 상단바 없이 시작
  if (q.get("rec") === "1") { hud.classList.add("hidden"); document.body.classList.add("rec"); }

  const sleep = (ms, t) => new Promise((res) => { const id = setTimeout(res, ms / speed); const chk = setInterval(() => { if (t !== token) { clearTimeout(id); clearInterval(chk); res(); } }, 50); setTimeout(() => clearInterval(chk), ms / speed + 60); });
  const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

  function glide(to, ms, t) {
    return new Promise((res) => {
      const from = scrollY, t0 = performance.now(), dur = Math.max(300, ms / speed);
      const f = (now) => {
        if (t !== token) return res();
        const p = Math.min(1, (now - t0) / dur);
        scrollTo(0, from + (to - from) * ease(p));
        p < 1 ? requestAnimationFrame(f) : res();
      };
      requestAnimationFrame(f);
    });
  }
  const maxY = () => document.documentElement.scrollHeight - innerHeight;

  async function runChapters(t) {
    const secs = [...document.querySelectorAll(".sec")];
    for (const s of secs) {
      if (t !== token) return;
      const top = Math.min(maxY(), s.getBoundingClientRect().top + scrollY);
      await glide(top, 1800, t);
      const dwell = (+s.dataset.dwell || 4) * 1000;
      if (s.classList.contains("pin")) {
        // 고정 구간: 단계(또는 진행도 구간)마다 천천히 내려가며 머문다
        const n = +s.dataset.n, span = s.offsetHeight - innerHeight, prog = s.dataset.pin === "progressive";
        for (let i = 0; i < n; i++) {
          const f = prog ? (i + 1) / n * 0.97 : (i + 0.5) / n;
          await glide(top + span * f, prog ? 2400 : 1400, t); await sleep(prog && i < n - 1 ? dwell * 0.4 : dwell, t);
        }
        await glide(top + span, 800, t);
      } else await sleep(dwell, t);
    }
    finish(t);
  }

  async function runContinuous(t) {
    let last = performance.now();
    await new Promise((res) => {
      const f = (now) => {
        if (t !== token) return res();
        const dt = (now - last) / 1000; last = now;
        const y = scrollY + 140 * speed * dt;
        scrollTo(0, y);
        if (y >= maxY() - 1) return res();
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
    finish(t);
  }

  function finish(t) { if (t === token) { running = false; btn.textContent = "▶ 시작"; } }
  function stop() { token++; running = false; btn.textContent = "▶ 시작"; cd.hidden = true; }
  function start() {
    token++; const t = token; running = true; btn.textContent = "❚❚ 정지";
    (mode === "continuous" ? runContinuous : runChapters)(t);
  }
  async function startWithCountdown() {
    const t = ++token; scrollTo(0, 0); cd.hidden = false;
    for (let i = 3; i > 0; i--) { cd.textContent = i; await new Promise((r) => setTimeout(r, 1000)); if (t !== token) { cd.hidden = true; return; } }
    cd.hidden = true; start();
  }
  const toggle = () => (running ? stop() : (scrollY > 5 ? start() : startWithCountdown()));

  btn.onclick = toggle;
  $("btnRestart").onclick = () => { stop(); scrollTo({ top: 0, behavior: "smooth" }); };
  sel.onchange = () => { mode = sel.value; if (running) { stop(); start(); } };
  rng.oninput = () => { speed = +rng.value; out.textContent = speed.toFixed(1) + "×"; };
  addEventListener("keydown", (e) => {
    if (e.target.matches("input,select")) return;
    if (e.code === "Space") { e.preventDefault(); toggle(); }
    else if (e.key === "r" || e.key === "R") $("btnRestart").click();
    else if (e.key === "h" || e.key === "H") hud.classList.toggle("hidden");
    else if (e.key === "ArrowUp") { rng.value = Math.min(3, speed + 0.25); rng.oninput(); }
    else if (e.key === "ArrowDown") { rng.value = Math.max(0.25, speed - 0.25); rng.oninput(); }
  });
  // 사용자가 직접 휠/터치하면 자동 스크롤 멈춤
  ["wheel", "touchstart"].forEach((ev) => addEventListener(ev, () => { if (running) stop(); }, { passive: true }));

  if (q.get("autoplay") === "1") startWithCountdown();
})();

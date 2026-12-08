/* 공용 컴포넌트 마크업 — 영상 페이지(render.js)와 디자인 시스템 페이지가 같은 함수를 씁니다. */
(function () {
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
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

  window.UI = { esc, RAR, divider, tip, nodeIcon };
})();

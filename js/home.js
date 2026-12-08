/* 유튜브처럼: 썸네일 + 제목 격자. 클릭하면 videos/<slug>/ 로 이동. 검색·분류 칩은 이 파일 안에서 거른다. */
(function () {
  const V = [...window.VIDEOS].sort((a, b) => b.date.localeCompare(a.date));
  const grid = document.getElementById("grid"), chips = document.getElementById("chips"), q = document.getElementById("q"), count = document.getElementById("count"), empty = document.getElementById("empty");
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tags = ["전체", ...new Set(V.flatMap((v) => v.tags || []))];
  let tag = "전체";
  chips.innerHTML = tags.map((t, i) => `<button class="chip${i === 0 ? " on" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  chips.onclick = (e) => { const b = e.target.closest(".chip"); if (!b) return; tag = b.dataset.t; chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === b)); draw(); };
  q.oninput = draw;

  const ago = (d) => { const days = Math.floor((Date.now() - new Date(d)) / 864e5); if (days < 1) return "오늘"; if (days < 7) return days + "일 전"; if (days < 30) return Math.floor(days / 7) + "주 전"; if (days < 365) return Math.floor(days / 30) + "개월 전"; return Math.floor(days / 365) + "년 전"; };
  const thumb = (v) => v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : `<div class="gen"><i></i><span>${esc(v.title)}</span></div>`;

  function draw() {
    const s = q.value.trim().toLowerCase();
    const list = V.filter((v) => (tag === "전체" || (v.tags || []).includes(tag)) && (!s || (v.title + " " + (v.tags || []).join(" ") + " " + (v.desc || "")).toLowerCase().includes(s)));
    count.textContent = list.length + "개 영상";
    empty.hidden = list.length > 0;
    grid.innerHTML = list.map((v) => {
      const draft = v.status === "draft";
      const inner = `<div class="th">${thumb(v)}${v.length ? `<em class="len">${esc(v.length)}</em>` : ""}${draft ? `<em class="soon">준비 중</em>` : ""}</div>
        <div class="meta"><i class="ava"></i><div><h3>${esc(v.title)}</h3><p>${esc((v.tags || []).join(" · "))}</p><p>${esc(v.date.replace(/-/g, "."))} · ${ago(v.date)}</p></div></div>`;
      return draft ? `<div class="vcard draft" aria-disabled="true">${inner}</div>` : `<a class="vcard" href="videos/${esc(v.slug)}/">${inner}</a>`;
    }).join("");
  }
  draw();
})();

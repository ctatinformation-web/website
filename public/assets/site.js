// ヘッダー：スクロールしたら紺色に
(() => {
  const h = document.querySelector("header");
  if (!h || document.body.classList.contains("sub")) return;
  const f = () => h.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", f, { passive: true }); f();
})();
// スマホのメニューの開け閉め
(() => {
  const btn = document.querySelector(".menu"), dr = document.querySelector(".drawer"), h = document.querySelector("header");
  if (!btn || !dr) return;
  btn.addEventListener("click", () => {
    const open = dr.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    h.classList.toggle("solid", open || scrollY > 40);
  });
  dr.addEventListener("click", (e) => { if (e.target.closest("a")) { dr.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
})();
// 活動報告の絞り込み
(() => {
  const bar = document.querySelector(".filters");
  if (!bar) return;
  const rows = [...document.querySelectorAll(".reports li")];
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const c = b.dataset.cat;
    rows.forEach((r) => (r.hidden = !!c && r.dataset.cat !== c));
  });
})();

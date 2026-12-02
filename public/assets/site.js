// スマホのメニューの開け閉め
(() => {
  const btn = document.querySelector(".menu"), dr = document.querySelector(".drawer");
  if (!btn || !dr) return;
  btn.addEventListener("click", () => {
    const open = dr.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  dr.addEventListener("click", (e) => { if (e.target.closest("a")) { dr.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
})();
// 活動報告の絞り込み
(() => {
  const bar = document.querySelector(".filters");
  if (!bar) return;
  const posts = [...document.querySelectorAll(".news .post")];
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const c = b.dataset.cat;
    posts.forEach((p) => (p.hidden = c && p.dataset.cat !== c));
  });
})();

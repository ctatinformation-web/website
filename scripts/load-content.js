// content/ の内容を読み込み、入力ミスがあれば日本語でビルドを止める
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";

const ROOT = path.resolve(import.meta.dirname, "..");
const C = (...p) => path.join(ROOT, "content", ...p);
const errors = [];
const err = (file, msg) => errors.push(`・${file}：${msg}`);

function readYaml(file) {
  try { return yaml.load(fs.readFileSync(C(file), "utf8")) || {}; }
  catch (e) { err(file, `書き方が正しくありません（${e.reason || e.message}）`); return {}; }
}
const need = (file, obj, key, label) => {
  if (obj[key] === undefined || obj[key] === null || String(obj[key]).trim() === "") err(file, `「${label}」が空です`);
};
// 画像パスは /images/... で保存される。ページからは相対パスで使うので先頭の / を外す
const img = (v) => (v ? String(v).replace(/^\//, "") : "");
const isUrl = (v) => /^https?:\/\//.test(v);

export function loadContent() {
  errors.length = 0;
  const site = readYaml("site.yml");
  need("site.yml", site, "name", "サークル名");
  need("site.yml", site, "email", "メールアドレス");
  for (const k of ["instagram", "facebook", "joinFormUrl"]) {
    if (site[k] && !isUrl(site[k])) err("site.yml", `「${k}」は https:// で始まるURLにしてください`);
  }

  const home = readYaml("home.yml");
  home.hero = home.hero || {};
  need("home.yml", home.hero, "titleBefore", "大きな見出し（前半）");
  home.hero.image = img(home.hero.image);
  home.aboutImage = img(home.aboutImage);
  home.aboutImage2 = img(home.aboutImage2);
  home.gallery = (home.gallery || []).slice(0, 5).map((g) => ({ caption: g?.caption || "", image: img(g?.image) }));
  while (home.gallery.length < 5) home.gallery.push({ caption: "", image: "" });
  home.stats = home.stats || [];
  home.goals = (home.goals || []).filter(Boolean);

  const acts = readYaml("activities.yml");
  const activities = (acts.items || []).map((a, i) => {
    const f = `activities.yml（${i + 1}番目）`;
    need(f, a, "id", "ID");
    need(f, a, "name", "活動名");
    if (a.id && !/^[a-z0-9-]+$/.test(a.id)) err(f, "IDは半角の小文字・数字・ハイフンだけにしてください");
    if (a.color && !/^#[0-9a-fA-F]{6}$/.test(a.color)) err(f, "色は #d7263d のような形で入れてください");
    return { ...a, color: a.color || "#d7263d", image: img(a.image) };
  });

  const join = readYaml("join.yml");
  join.steps = join.steps || [];
  join.faq = join.faq || [];
  join.image = img(join.image);

  // 活動報告
  const dir = C("reports");
  const slugs = new Set();
  const reports = [];
  for (const name of fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith(".md")) : []) {
    const raw = fs.readFileSync(path.join(dir, name), "utf8");
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    const f = `reports/${name}`;
    if (!m) { err(f, "先頭の --- で囲まれた部分がありません"); continue; }
    let fm;
    try { fm = yaml.load(m[1]) || {}; } catch (e) { err(f, `書き方が正しくありません（${e.reason || e.message}）`); continue; }
    need(f, fm, "title", "タイトル");
    need(f, fm, "slug", "URL用の名前");
    if (fm.slug && !/^[a-z0-9-]+$/.test(fm.slug)) err(f, "URL用の名前は半角の小文字・数字・ハイフンだけにしてください（例：bls-course-2027）");
    if (fm.slug && slugs.has(fm.slug)) err(f, `URL用の名前「${fm.slug}」が、ほかの記事と重なっています`);
    slugs.add(fm.slug);
    const d = fm.date instanceof Date ? fm.date : new Date(fm.date);
    if (isNaN(d)) { err(f, "日付が正しくありません"); continue; }
    if (fm.published === false) continue;
    const ymd = `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${String(d.getUTCDate()).padStart(2, "0")}`;
    reports.push({ ...fm, image: img(fm.image), date: d, ymd, iso: d.toISOString().slice(0, 10), body: m[2].trim() });
  }
  reports.sort((a, b) => b.date - a.date);

  if (errors.length) {
    throw new Error("\n\n入力内容に直すところがあります。管理画面で次の項目を確認してください。\n" + errors.join("\n") + "\n");
  }
  return { site, home, activities, join, reports };
}

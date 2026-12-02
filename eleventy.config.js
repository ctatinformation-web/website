import markdownIt from "markdown-it";
import { loadContent } from "./scripts/load-content.js";

export default function (cfg) {
  const md = markdownIt({ html: true, linkify: true, breaks: true });
  const data = loadContent();
  for (const [k, v] of Object.entries(data)) cfg.addGlobalData(k, v);

  cfg.addPassthroughCopy({ public: "." });
  cfg.addWatchTarget("content/");
  cfg.addFilter("pad2", (n) => String(n).padStart(2, "0"));
  cfg.addFilter("md", (s) => md.render(String(s || "")));
  // ページの深さに合わせて相対パスにする（reports/ の中のページは ../ を付ける）
  cfg.addFilter("rel", (p, url) => {
    if (!p || /^(https?:|mailto:|#)/.test(p)) return p;
    const depth = (url || "/").split("/").length - 2;
    return "../".repeat(Math.max(0, depth)) + String(p).replace(/^\//, "");
  });

  return {
    dir: { input: "src", includes: "_includes", output: "_site" },
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "html"],
  };
}

# CLAUDE.md — AI（と上級者）向けの引き継ぎ書

C-TAT（千葉大学医学部 救急サークル）の公式サイト `https://ctat-chiba.com` のリポジトリです。
編集するのは毎年入れ替わる学生（プログラミング未経験が前提）。変更は「後輩が管理画面だけで回せるか」を基準に判断すること。

## しくみ
```
Pages CMS（app.pagescms.org, 設定は .pages.yml）
  → GitHub のこのリポジトリ（main）に commit
  → GitHub Actions（.github/workflows/deploy.yml）：npm ci → npm run build（eleventy：src/ + content/ → _site/）
  → GitHub Pages に公開（独自ドメイン ctat-chiba.com。DNS は Xserverドメイン）
```

## フォルダ
| パス | 役割 |
|---|---|
| `content/*.yml`, `content/reports/*.md` | 管理画面で編集されるデータ（文章・写真・記事） |
| `src/*.njk`, `src/reports/` | ページのテンプレート（Nunjucks）。共通部分は `src/_includes/base.njk`・`macros.njk` |
| `public/` | そのまま公開されるファイル（`assets/style.css`・`assets/site.js`・`images/`・favicon） |
| `scripts/load-content.js` | content/ の読み込みと入力チェック（エラーは日本語でビルドを止める） |
| `.pages.yml` | 管理画面の入力欄 |

## ルール
1. 入力欄を増やすときは `.pages.yml`・`scripts/load-content.js`・`src/` の3か所をそろえる。
2. 変更したら `npm run build` を通し、見た目の変更は PC・スマホのスクリーンショットで確認する。
3. **どんな変更も、main に push（＝公開）する前に、利用者に画像と内容をすべて見せて確認をもらう（利用者の指示）。**
4. 記事の `slug`・活動の `id` は URL に使う。公開後は変えない。
5. 後輩が読む文章はやさしい日本語で。commit メッセージは日本語で、何をなぜ変えたかを書く。
6. パスワード・トークンなどの秘密は、このファイルにもマニュアルにも書かない。
7. DNS（Xserverドメイン）の TXT レコード `_github-pages-challenge-ctatinformation-web` は、ドメインの持ち主の証明に使うので消さない。

## マニュアル
- 後輩向けマニュアルは、このリポジトリの中に C-TAT 専用として作る（亥鼻祭のマニュアルとは別。利用者の指示）。

## 経緯
- 2026-12：旧サイト（Wix：ctatinformation.wixsite.com/website）から移行。旧サイトは残して新サイトへの案内を置く方針。
- ドメイン ctat-chiba.com は Xserverドメインで取得。ネームサーバーは「XServer Domain」（ns1〜3.xdomain.ne.jp）。取得直後はネームサーバー未設定で、GitHub の証明が通らなかった。
- 2026-12-02 利用者の決定：来年度の新体制の内容（4区分・1年目のBLS取得・2年目から所属）はまだ載せない。入会の対象は千葉大学の学生に限る。見出し「目の前の命を、救える人になる。」は確定。ロゴは利用者から届く予定。
- 2026-12-02 利用者の要望「もっとかっこいいサイトに」で、写真を大きく使うデザインに作り直した。写真の枠には番号（写真①〜⑬）を付け、どの写真をどこに入れるか伝えられるようにしてある。

# INNERVITA LAB — Official Brand & Research Archive (Japanese GEO site)

INNERVITA LAB（インナービタラボ）の公式ブランド・研究アーカイブです。
「24時間、整える。」を掲げ、食前・食後・おやすみ前の1日を3つの習慣（BLOCK 24・SLIM 24・CLEAN 24）で設計する
「RESET 24 SYSTEM」の製品仕様・価格・セット・比較表・原料研究・FAQ を、日本語で公開しています。

- Live: https://bighitman1106-cmd.github.io/innervitalab-jp/
- Operator: 株式会社DreamBio（DreamBio）
- Contact: cs@innervitalab.com / Instagram [@innervitalab](https://www.instagram.com/innervitalab/)
- Official shop: https://www.qoo10.jp/shop/innervitalab

> This repository is the dedicated site for the INNERVITA LAB brand only.

## Structure

| Path | Contents |
|---|---|
| `index.html` | Brand manifesto, RESET 24 SYSTEM, product lineup (model visuals), price & sets, 3-product fact table, research overview, FAQ (12 Q&A), official channels |
| `products/block24.html` | BLOCK 24 — STEP 01 / 食事のタイミングに (Qoo10 `1206661158`) |
| `products/slim24.html` | SLIM 24 — STEP 02 / 食後のひと息に (Qoo10 `1206658926`) |
| `products/clean24.html` | CLEAN 24 — STEP 03 / おやすみ前に (Qoo10 `1206860331`) |
| `science.html` | 原料研究アーカイブ — 10 + 34 + 25 = 69 public references |
| `about.html` | Brand, company, contact, disclaimers, privacy |
| `404.html` | Custom 404 page |
| `robots.txt` | Crawlers incl. GPTBot / OAI-SearchBot / ClaudeBot / PerplexityBot / Google-Extended allowed |
| `sitemap.xml` | 6 canonical URLs |
| `llms.txt` / `llms-full.txt` | AI-crawler summaries (llmstxt.org format; Japanese + English summary) |
| `assets/` | Self-hosted subset fonts (woff2), CSS, JS, WebP images, 2026-12-24 model visuals (`DP_IVL_*_860.jpg`), OG image |

## Structured data (JSON-LD)

- `index.html`: `Organization`, `Brand`, `WebSite`, `ItemList` (3 × `Product` + 2 × set `Product`, with `AggregateOffer` JPY prices), `FAQPage` (12 Q&A)
- product pages: `Product` (with `additionalProperty` + `AggregateOffer` JPY prices), `BreadcrumbList`, `FAQPage`
- `science.html`: `Article`, `BreadcrumbList`
- `about.html`: `AboutPage`, `Organization`, `Brand`, `BreadcrumbList`

Visible FAQ text and `FAQPage` JSON-LD are generated from the same source strings (verified identical).

## Data basis (2026-12-24)

- 商品情報（内容量・原材料名・主な成分・摂取方法・ご注意）: Qoo10 `innervitalab` 商品情報 / INNERVITA LAB 3종 최종본 (출처보강완성)
- 原料研究: BLOCK 24 **10件** / SLIM 24 **34件** / CLEAN 24 **25件**（合計69件）
- CLEAN 24 にガルシニア（HCA）は配合していません（SLIM 24 に HCA 1,000mg）。
- `5,400 GDU/g` はブロメラインの**原料規格値（酵素活性）**であり、製品中の含有量ではありません。
- 標準価格（税込・2026-12-24確認）: 単品1箱 3,480円 / 同製品3箱セット 6,280円（1箱あたり2,093円）/ 3種 完結セット（各1箱・計3箱）6,280円 / 3種 6箱 フルセット（各2箱・計6箱）10,980円（1箱あたり1,830円）。キャンペーン・クーポン・送料・在庫は Qoo10 公式ショップの表示に従います。
- SLIM 24 内容量: 1箱10包（5g・最大20杯分）。「最大20杯分」はお好みに合わせて水の量を調整した場合の最大杯数です。
- モデルビジュアル: 2026-12-24 Qoo10詳細用モデルカット（3人組ブランドビジュアル・単品3種・シーンカット）。

## Editing & rebuild

The generator source lives in `_src/` (not committed; `.gitignore`).

```bash
cd _src
python3 build.py            # regenerate HTML + robots.txt + sitemap.xml + llms*.txt
python3 assets.py fonts     # re-subset woff2 fonts for the characters currently used
python3 assets.py og        # re-render assets/img/og.jpg (needs Chromium/Playwright)
python3 qa.py               # content / compliance / links / JSON-LD checks
```

- Edit facts in `_src/data.py`, layout/text in `_src/build.py`, design tokens in `assets/css/site.css`.
- Images are in `assets/img/` (WebP). Regenerate them with `python3 assets.py images` when sources change.

## Custom domain (later)

When `innervitalab.com` is connected:

1. Update `BASE` in `_src/data.py` to `https://innervitalab.com` and rebuild (`build.py`) so canonical / JSON-LD / sitemap / llms URLs change.
2. Replace the `/innervitalab-jp/` prefix in `404.html` links (or regenerate 404 with the new prefix).
3. Add `CNAME` containing `innervitalab.com` and configure DNS → GitHub Pages, then enable HTTPS.

## Compliance notes

- 薬機法: no efficacy claims (`血糖値` / `体脂肪` / `痩せ` / `デトックス` etc. are 0 hits).
  Research descriptions are framed as 原料に関する学術研究 and always carry a disclaimer.
- Each page carries: 「疾病の予防および治療を目的とした医薬品ではありません」
  「日本国内における機能性表示食品・栄養機能食品の届出はしておりません」.

# サルでもわかる金融 — プロ版スターター（Next.js + Tailwind）
- 洗練デザイン（青のブランドカラー）
- About / 免責 / ニュースレター / 2本の記事つき

## 公開（Vercel）
1. ZIPを解凍 → 中身をGitHubへアップ（フォルダ直下に `app/`, `package.json` …が見える形）
2. Vercelで New Project → Import from GitHub → Deploy

## 変更ポイント
- タイトルなど：`app/layout.tsx` / `app/page.tsx`
- カラー：`tailwind.config.js` の `brand` を変更
- 記事：`app/articles/*/page.tsx`

# サルでもわかる金融 — スターター（Next.js + Tailwind）

コード不要で公開できます（Vercel推奨）。

## 公開最短ルート（ブラウザだけ）
1. このZIPを解凍して中身を用意
2. GitHubで新しいリポジトリを作成 → フォルダ内の**中身**をアップロード（ドラッグ＆ドロップ）
3. Vercelにログイン → New Project → GitHubからリポジトリを選択 → Deploy
4. 数分でURLが発行されます（https://xxxxx.vercel.app）

## 変更ポイント
- サイト名や色：`app/page.tsx` / `tailwind.config.js`
- 記事本文：`app/articles/intro/page.tsx`
- トップのカードやニュース：`app/page.tsx` 内の配列

## ローカルで試す（任意）
```bash
npm install
npm run dev
```
http://localhost:3000 を開く

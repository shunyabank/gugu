export const metadata = { title: "ニュースレター", description: "週1回、やさしい金融の要点をお届け。" };
export default function Page() {
  return (
    <main className="container py-16">
      <div className="max-w-xl card p-6">
        <h1 className="title mb-2">ニュースレター</h1>
        <p className="lead mb-6">週1回、やさしい金融の要点をメールでお届けします。</p>
        <form className="flex gap-2">
          <input type="email" required placeholder="メールアドレス" className="flex-1 rounded-xl border px-3 py-2 bg-white/90 dark:bg-neutral-800/90" />
          <button className="btn-primary" type="submit">登録</button>
        </form>
        <p className="text-xs text-neutral-500 mt-3">※ ダミーフォームです。実運用はResendやFormspreeの連携を設定してください。</p>
      </div>
    </main>
  );
}

export const metadata = { title: "免責・プライバシー", description: "免責事項とプライバシーポリシー" };
export default function Page() {
  return (
    <main className="container py-12">
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h1>免責事項</h1>
        <p>本サイトの内容は教育・情報提供を目的とした一般的なものであり、投資助言を目的とするものではありません。投資判断はご自身の責任で行ってください。</p>
        <h2>プライバシー</h2>
        <p>フォームなどで取得した情報は、通知した目的の範囲でのみ利用します。Cookieの利用についてはブラウザ設定で管理できます。</p>
      </div>
    </main>
  );
}

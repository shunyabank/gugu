export const metadata = {
  title: "【サルでもわかる金融②】金利とは？かんたん図解",
  description: "金利＝お金の“時間の値段”。借りる人と貸す人が交換する価値を、身近な例でやさしく解説。"
};
export default function Page() {
  return (
    <main className="container py-10">
      <article className="prose prose-neutral dark:prose-invert max-w-none">
        <h1>【サルでもわかる金融②】金利とは？かんたん図解</h1>
        <p>金利は、お金の「時間の値段」です。100円をいま受け取るのと、1年後に受け取るのでは価値が違います。その差を埋めるのが金利です。</p>
        <h2>ポイント</h2>
        <ul>
          <li>借り手は「今すぐにお金が必要」→ 金利を払う</li>
          <li>貸し手は「将来まで待つ」→ 金利を受け取る</li>
          <li>物価（インフレ）や信用リスクが高いほど、金利は高くなりやすい</li>
        </ul>
        <p className="text-sm text-neutral-500">※ 金利の数値や商品例は解説目的で簡略化しています。</p>
      </article>
    </main>
  );
}

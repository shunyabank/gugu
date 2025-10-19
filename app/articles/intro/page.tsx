export const metadata = {
  title: "【サルでもわかる金融①】金融とは？お金を回す“血液”のしくみ",
  description: "金融＝お金の余る人と足りない人をつなぐ仕組み。銀行・証券・保険の役割まで、むずかしい言葉なしでやさしく解説。"
};

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">【サルでもわかる金融①】金融とは？お金を回す“血液”のしくみ</h1>
      <p className="text-neutral-700 dark:text-neutral-300 mb-6">
        「金融」と聞くと難しそう…でも、じつは私たちの日常に欠かせない“血液”のような存在です。
        このページでは、むずかしい用語を使わずに「金融とは何か」をやさしく説明します。
      </p>
      <ol className="list-decimal ml-5 space-y-4">
        <li>
          <strong>金融の意味：</strong> お金の「余っている人」と「足りない人」をつなぐ仕組みです。
          たとえば、貯金 → 銀行 → 企業への融資 → 給料としてまた人へ、という流れが生まれます。
        </li>
        <li>
          <strong>3つの柱：</strong>
          <ul className="list-disc ml-5 mt-2 space-y-2">
            <li><strong>銀行</strong>：お金を預かり、必要な人に貸します。</li>
            <li><strong>証券</strong>：株や債券などを通して企業が資金を集めます。</li>
            <li><strong>保険</strong>：もしもの時に備えて、みんなでお金を融通し合います。</li>
          </ul>
        </li>
        <li>
          <strong>止まるとどうなる？</strong> 企業が借りられない → 給料が払えない → 消費が止まる → 経済が弱ります。
        </li>
        <li>
          <strong>なぜ大事？</strong> 金融があるから、時間とリスクを超えてお金が動けます。
          「今余っているお金」を「将来必要な人」へ橋渡しできるからです。
        </li>
      </ol>
      <hr className="my-8" />
      <p className="text-sm text-neutral-500">※ これは教育目的の一般的な解説です。個別の投資助言ではありません。</p>
    </main>
  );
}

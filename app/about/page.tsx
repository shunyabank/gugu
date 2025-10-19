export const metadata = { title: "About", description: "このサイトについて" };
export default function Page() {
  return (
    <main className="container py-12">
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h1>About</h1>
        <p>「サルでもわかる金融」は、ニュースの要点と基礎解説をわかりやすくお届けする個人メディアです。青を基調に、見やすさと信頼性を大切にしています。</p>
      </div>
    </main>
  );
}

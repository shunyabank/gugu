import "./globals.css";

export const metadata = {
  title: "サルでもわかる金融 | Finance for Everyone",
  description: "青を基調にしたやさしい金融メディア。ニュースと基礎解説。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="text-neutral-900 dark:text-neutral-50">{children}</body>
    </html>
  );
}

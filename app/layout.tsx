import "./globals.css";
import { Analytics } from "./parts/analytics";

export const metadata = {
  title: "サルでもわかる金融 — Finance for Everyone",
  description: "青を基調にした、やさしく・洗練された金融メディア。ニュースと基礎解説。",
  openGraph: { title: "サルでもわかる金融", description: "やさしく・洗練された金融メディア", type: "website" },
  twitter: { card: "summary_large_image", title: "サルでもわかる金融", description: "やさしく・洗練された金融メディア" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="text-neutral-900 dark:text-neutral-50">
        <div className="min-h-screen flex flex-col">
          <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-neutral-900/70 border-b">
            <div className="container py-3 flex items-center gap-4">
              <a href="/" className="flex items-center gap-2 font-bold tracking-tight text-brand-700 dark:text-brand-300">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-brand-600 text-white">S</span>
                <span>サルでもわかる金融</span>
              </a>
              <nav className="ml-auto hidden sm:flex items-center gap-4">
                <a className="brand-link" href="/articles/intro">はじめての方へ</a>
                <a className="brand-link" href="/about">About</a>
                <a className="brand-link" href="/policy">免責</a>
                <a className="btn-primary" href="/newsletter">ニュースレター</a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t">
            <div className="container py-8 text-sm text-neutral-500 grid sm:grid-cols-3 gap-6">
              <div>
                <div className="font-semibold mb-2">サルでもわかる金融</div>
                <p className="leading-relaxed">金融ニュースと基礎解説を、やさしく・洗練されたデザインで。</p>
              </div>
              <div>
                <div className="font-semibold mb-2">Links</div>
                <div className="flex flex-col gap-1">
                  <a className="brand-link" href="/about">About</a>
                  <a className="brand-link" href="/policy">免責・プライバシー</a>
                  <a className="brand-link" href="/sitemap.xml">Sitemap</a>
                </div>
              </div>
              <div>
                <div className="font-semibold mb-2">© {new Date().getFullYear()} Saru Finance</div>
                <div className="text-neutral-400">教育目的の一般的情報であり、投資助言ではありません。</div>
              </div>
            </div>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  );
}

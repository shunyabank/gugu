'use client';
import { useMemo, useState } from "react";
import { Search, Newspaper, BookOpen, BarChart3, TrendingUp, ShieldCheck, Clock, Globe2, ArrowRight } from "lucide-react";

const TOPICS = [
  { key: "macro", label: "Macro" },
  { key: "markets", label: "Markets" },
  { key: "banking", label: "Banking" },
  { key: "realestate", label: "Real Estate" },
  { key: "fintech", label: "Fintech" },
  { key: "policy", label: "Policy" },
  { key: "crypto", label: "Crypto" },
] as const;

const NEWS = [
  { id: 1, title: "金利と物価：基礎の基礎（きょうの3分）", dek: "物価と金利の関係を生活例で。", topic: "macro", source: "Daily Brief", timestamp: new Date().toISOString(), href: "/articles/intro" },
  { id: 2, title: "銀行はどう儲ける？スプレッド入門", dek: "預金と貸出の“差”が利益のタネ。", topic: "banking", source: "Explainer", timestamp: new Date().toISOString(), href: "/articles/interest-rate" },
];

function Chip({ children }: { children: React.ReactNode }) { return <span className="badge">{children}</span>; }
function Card({ children }: { children: React.ReactNode }) { return <div className="card">{children}</div>; }
function CardBody({ children }: { children: React.ReactNode }) { return <div className="p-5">{children}</div>; }
function Section({ title, icon }: { title: string; icon?: React.ReactNode }) { return <div className="flex items-center gap-2 mb-3">{icon}<h2 className="h2">{title}</h2></div>; }
function timeAgo(iso: string) { const d=new Date(iso); const m=Math.floor((Date.now()-d.getTime())/60000); if(m<60)return `${m}分前`; const h=Math.floor(m/60); if(h<24) return `${h}時間前`; return `${Math.floor(h/24)}日前`; }

export default function Home() {
  const [q, setQ] = useState(""); const [topic, setTopic] = useState("");
  const filtered = useMemo(()=> NEWS.filter(n => (topic? n.topic===topic:true) && (q? (n.title+ n.dek).toLowerCase().includes(q.toLowerCase()):true)), [q,topic]);

  return (
    <div>
      <section className="border-b bg-gradient-to-b from-brand-50 to-white dark:from-[#0a1220] dark:to-[#0a0f1a]">
        <div className="container py-16 sm:py-24">
          <div className="max-w-3xl">
            <h1 className="title mb-4">サルでもわかる金融</h1>
            <p className="lead mb-6">ニュースの要点とやさしい解説を、洗練されたデザインで。青を基調に、見やすく・わかりやすく。</p>
            <div className="flex items-center gap-3">
              <a className="btn-primary" href="/articles/intro">はじめての方へ <ArrowRight className="w-4 h-4" /></a>
              <a className="btn-ghost" href="/newsletter">ニュースレター</a>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-6">
        <div className="relative">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="記事を検索（例：金利、銀行、株）" className="w-full rounded-2xl border pl-11 pr-4 py-3 bg-white/90 dark:bg-neutral-800/90 focus:outline-none" />
          <Search className="w-5 h-5 absolute left-3.5 top-3.5" />
        </div>
      </section>

      <section className="container py-2">
        <Section title="トピック" icon={<BarChart3 className="w-5 h-5 text-brand-600" />} />
        <div className="flex flex-wrap gap-2">
          <button onClick={()=>setTopic("")} className={`px-3 py-1 rounded-full border text-sm ${topic===""? "bg-brand-600 text-white":"hover:bg-brand-50"}`}>All</button>
          {TOPICS.map(t => <button key={t.key} onClick={()=>setTopic(t.key)} className={`px-3 py-1 rounded-full border text-sm ${topic===t.key? "bg-brand-600 text-white":"hover:bg-brand-50"}`}>{t.label}</button>)}
        </div>
      </section>

      <section className="container py-6 sm:py-10">
        <Section title="最新記事" icon={<Newspaper className="w-5 h-5 text-brand-600" />} />
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {filtered.map(n => (
            <Card key={n.id}><CardBody>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-medium leading-snug"><a className="hover:underline" href={n.href}>{n.title}</a></h3>
                  <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-300">{n.dek}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
                    <Chip>{n.source}</Chip><span>•</span>
                    <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{timeAgo(n.timestamp)}</span>
                    <span>•</span><span className="inline-flex items-center gap-1"><Globe2 className="w-3 h-3" />{n.topic}</span>
                  </div>
                </div>
              </div>
            </CardBody></Card>
          ))}
        </div>
      </section>
    </div>
  );
}

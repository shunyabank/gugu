'use client';
import React, { useMemo, useState } from "react";
import { Search, Newspaper, BookOpen, BarChart3, TrendingUp, ShieldCheck, Clock, Globe2, Banana } from "lucide-react";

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
  { id: 1, title: "金利と物価：基礎の基礎（きょうの3分）", dek: "物価と金利の関係を生活例で。", topic: "macro", source: "Daily Brief", timestamp: new Date().toISOString() },
  { id: 2, title: "銀行はどう儲ける？スプレッド入門", dek: "預金と貸出の“差”が利益のタネ。", topic: "banking", source: "Explainer", timestamp: new Date().toISOString() },
] as const;

function Chip({ children }: { children: React.ReactNode }) { return <span className="badge">{children}</span>; }
function Card({ children }: { children: React.ReactNode }) { return <div className="card">{children}</div>; }
function CardBody({ children }: { children: React.ReactNode }) { return <div className="p-5">{children}</div>; }
function Section({ title, icon }: { title: string; icon?: React.ReactNode }) {
  return <div className="flex items-center gap-2 mb-3">{icon}<h2 className="h2">{title}</h2></div>;
}
function timeAgo(iso: string) { const d=new Date(iso); const m=Math.floor((Date.now()-d.getTime())/60000); if(m<60)return `${m}分前`; const h=Math.floor(m/60); if(h<24) return `${h}時間前`; return `${Math.floor(h/24)}日前`; }

export default function Home() {
  const [q, setQ] = useState(""); const [topic, setTopic] = useState("");
  const filtered = useMemo(()=> NEWS.filter(n => (topic? n.topic===topic:true) && (q? (n.title+ n.dek).toLowerCase().includes(q.toLowerCase()):true)), [q,topic]);
  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white dark:from-[#0b1220] dark:to-[#0b0f1a]">
      <header className="sticky top-0 z-30 border-b bg-white/70 dark:bg-neutral-900/70 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2 text-brand-700 dark:text-brand-300">
            <BarChart3 className="w-5 h-5" />
            <span className="font-bold tracking-tight">サルでもわかる金融</span>
          </div>
          <div className="ml-auto w-full sm:w-96">
            <div className="relative">
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="記事を検索（例：金利、銀行、株）" className="w-full rounded-full border pl-10 pr-4 py-2 bg-white/90 dark:bg-neutral-800/90 focus:outline-none" />
              <Search className="w-4 h-4 absolute left-3 top-2.5" />
            </div>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          <Card><CardBody><div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-brand-600" /><div><h1 className="h1">Daily Brief</h1><p className="lead">3分で読める市場の要点。</p></div>
          </div></CardBody></Card>
          <Card><CardBody><div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-brand-600" /><div><h2 className="h1">やさしい解説</h2><p className="lead">専門用語なしで仕組みを理解。</p></div>
          </div></CardBody></Card>
          <Card><CardBody><div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-brand-600" /><div><h2 className="h1">免責</h2><p className="lead">投資助言ではありません。</p></div>
          </div></CardBody></Card>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-2 sm:py-4">
        <Section title="トピック" icon={<BarChart3 className="w-5 h-5 text-brand-600" />} />
        <div className="flex flex-wrap gap-2">
          <button onClick={()=>setTopic("")} className={`px-3 py-1 rounded-full border text-sm ${topic===""? "bg-brand-600 text-white":"hover:bg-brand-50"}`}>All</button>
          {TOPICS.map(t => <button key={t.key} onClick={()=>setTopic(t.key)} className={`px-3 py-1 rounded-full border text-sm ${topic===t.key? "bg-brand-600 text-white":"hover:bg-brand-50"}`}>{t.label}</button>)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        <Section title="最新記事" icon={<Newspaper className="w-5 h-5 text-brand-600" />} />
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {filtered.map(n => (
            <Card key={n.id}><CardBody>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-medium leading-snug"><a className="hover:underline" href="/articles/intro">{n.title}</a></h3>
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

      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-neutral-500 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
          <span>© {new Date().getFullYear()} サルでもわかる金融</span><span>·</span>
          <a className="hover:underline" href="/articles/intro">はじめての方へ：金融とは？</a>
          <a className="hover:underline" href="#">免責・プライバシー</a>
        </div>
      </footer>
    </div>
  );
}

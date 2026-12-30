"use client";
import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import Projects from "@/components/Projects";
import { profile as me, projects, experience, publications, stack } from "@/data/portfolio";
export default function Home() {
  const [story, setStory] = useState(false);
  const [light, setLight] = useState(false);
  const [tab, setTab] = useState("Organisasi");
  const [copied, setCopied] = useState(false);
  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 p-3">
          <a href="#" className="font-extrabold">davi<span className="text-blue">.</span>dev</a>
          <div className="hidden gap-6 text-sm text-muted md:flex">{["Projects","Experience","Research"].map(n => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-ink">{n}</a>)}</div>
          <div className="flex gap-2">
            <button aria-label="Ganti tema" className="btn !px-2" onClick={() => { document.documentElement.classList.toggle("light", !light); setLight(!light); }}>{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
            <a href="#contact" className="btn">Contact</a>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl space-y-20 px-4 py-8">
        <header className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#12062b] via-[#2a0d5c] to-[#3b1a78] px-5 pt-10 text-center text-white">
          <div className="stars absolute inset-0 -z-10" />
          <p className="text-violet-200">Halo, fellow galaxy member 👋</p>
          <h1 className="mt-2 text-5xl font-extrabold md:text-7xl">Aku Davi Sulaiman</h1>
          <p className="neon mt-3 text-xl font-bold md:text-2xl">{me.tagline}</p>
          <p className="mx-auto mt-4 max-w-xl text-violet-100">{me.bio}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><a href="#projects" className="btn border-transparent bg-fuchsia-600">Lihat proyek</a><a href="/CV_Davi.pdf" download className="btn border-violet-300">Download CV</a></div>
          <div className="relative mx-auto mt-10 w-56 md:w-64">
            <div className="absolute inset-0 rotate-6 rounded-3xl bg-fuchsia-600" /><div className="absolute inset-0 -rotate-6 rounded-3xl border-2 border-cyan" />
            <img src="/images/profile-davi.webp" alt={me.name} className="relative aspect-[4/5] w-full rounded-3xl object-cover" />
            <span aria-hidden className="float absolute -right-10 -top-8 text-6xl">🧑‍🚀</span>
            <span aria-hidden className="float absolute -left-12 top-1/2 text-5xl">🪐</span>
          </div>
          <div className="planet relative -mx-5 -mt-12 px-5 pb-10 pt-24">
            <button onClick={() => setStory(!story)} aria-expanded={story} className="btn border-white bg-black/40">{story ? "Tutup cerita" : "Klik untuk buka ceritaku"}</button>
            {story && <p className="mx-auto mt-4 max-w-xl rounded-2xl border border-white/50 bg-black/50 p-4">Aku suka mengubah data mentah jadi sesuatu yang bisa dipakai: model, dashboard, sampai aplikasi web. Skripsiku, chatbot IndoBERT-QWEN3, menghasilkan paper yang diterima di ICITCOM 2026.</p>}
          </div>
        </header>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{[[String(projects.filter(p => p.image).length),"Proyek"],[String(publications.length),"Publikasi"],["3.83","IPK"],["Top 4","YELP 9 Bank Indonesia"]].map(([a,b]) => <div key={b} className="card text-center"><p className="text-3xl font-extrabold text-fuchsia-500">{a}</p><p className="text-sm text-muted">{b}</p></div>)}</div>
        <section>
          <h2 className="h2">Yang bisa aku kerjakan</h2>
          <div className="grid gap-4 md:grid-cols-4">{[["🤖","Machine Learning","Python, PyTorch, TensorFlow, NLP, LLM"],["🔬","Data Science","Pandas, scikit-learn, clustering, prediksi"],["📊","Data & BI","Pengolahan data, Excel, Power BI"],["🌐","Web","Laravel, FastAPI, Next.js, Tailwind"]].map(([i,t,x]) => <div key={t} className="card transition-transform hover:-rotate-2"><span className="text-4xl">{i}</span><h3 className="mt-3 font-bold">{t}</h3><p className="text-sm text-muted">{x}</p></div>)}</div>
        </section>
        <Projects />
        <section id="experience">
          <h2 className="h2">Experience & Achievements</h2>
          <div className="mb-4 flex flex-wrap gap-2">{Object.keys(experience).map(k => <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`btn ${tab === k ? "border-blue bg-blue text-white" : ""}`}>{k}</button>)}</div>
          <ol className="card space-y-5">{experience[tab].map(([t,d,x]) => <li key={t} className="border-l-2 border-blue pl-4"><p className="font-bold">{t}</p><p className="text-sm text-sky [.light_&]:text-blue">{d}</p><p className="text-muted">{x}</p></li>)}</ol>
        </section>
        <section id="research">
          <h2 className="h2">Research & Publications</h2>
          <div className="space-y-3">{publications.map(([v,t,u]) => <article key={t} className="card"><p className="text-sm text-muted">{v}</p><h3 className="font-bold">{t}</h3>{u && <a href={u} target="_blank" rel="noreferrer" className="text-sm text-blue underline">Baca artikel</a>}</article>)}</div>
        </section>
        <div className="overflow-hidden" aria-label={stack.join(", ")}><div className="flex w-max animate-marquee">{[...stack,...stack].map((s,i) => <span key={i} className="btn mr-3 whitespace-nowrap">{s}</span>)}</div></div>
        <footer id="contact" className="card text-center md:p-12">
          <h2 className="h2">Let’s Collaborate</h2>
          <p className="mb-6 text-muted">Terbuka untuk kolaborasi riset dan proyek teknologi.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="btn bg-blue text-white" onClick={() => navigator.clipboard.writeText(me.email).then(() => setCopied(true))}>{copied ? "Email tersalin" : "Salin email"}</button>
            <a className="btn" href={`mailto:${me.email}`}>Email</a><a className="btn" href={me.wa}>WhatsApp</a><a className="btn" href={me.linkedin}>LinkedIn</a><a className="btn" href={me.github}>GitHub</a>
          </div>
        </footer>
      </main>
    </>
  );
}

"use client";
import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import Projects from "@/components/Projects";
import { profile as me, projects, archive, experience, publications, stack } from "@/data/portfolio";
export default function Home() {
  const [light, setLight] = useState(false);
  const [tab, setTab] = useState("Organisasi");
  const [copied, setCopied] = useState(false);
  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 p-3">
          <a href="#" className="font-extrabold">davi<span className="text-blue">.</span>dev</a>
          <div className="order-last flex w-full justify-center gap-6 text-sm text-muted md:order-none md:w-auto">{["Projects","Experience","Research"].map(n => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-ink">{n}</a>)}</div>
          <div className="flex gap-2">
            <button aria-label="Ganti tema" className="btn !px-2" onClick={() => { document.documentElement.classList.toggle("light", !light); setLight(!light); }}>{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
            <a href="#contact" className="btn">Contact</a>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl space-y-20 px-4 py-8">
        <header className="grid gap-4 md:grid-cols-3">
          <div aria-hidden className="galaxy" />
          <div className="card flex flex-col items-center justify-center !bg-card/70 text-center md:col-span-2 md:items-start md:p-12 md:text-left">
            <p className="text-sm font-semibold text-blue">Lulusan Informatika, Universitas Bengkulu</p>
            <h1 className="my-3 text-4xl font-extrabold tracking-tight md:text-6xl">{me.name}</h1>
            <p className="max-w-xl text-muted">{me.bio}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3"><a href="#projects" className="btn border-blue bg-blue text-white">Lihat proyek</a><a href="/CV_Davi.pdf" download className="btn">Download CV</a></div>
          </div>
          <img src="/images/profile-davi.webp" alt={me.name} className="card h-full max-h-96 w-full object-cover !p-2" />
          {[["Machine Learning","Python, PyTorch, TensorFlow, NLP, LLM"],["Data & BI","Pengolahan data, analisis, Power BI"],["Web Development","Laravel, FastAPI, Next.js, Tailwind"]].map(([t,x]) => <div key={t} className="card hover:-translate-y-1"><h2 className="font-bold">{t}</h2><p className="mt-1 text-sm text-muted">{x}</p></div>)}
        </header>
        <Projects />
        <section id="repos">
          <h2 className="h2">Semua repository</h2>
          <div className="grid gap-4 md:grid-cols-2">{archive.map(([g,r]) => <div key={g} className="card"><h3 className="mb-3 font-bold">{g}</h3><div className="flex flex-wrap gap-2">{r.split(" ").map(n => <a key={n} href={`${me.github}/${n}`} target="_blank" rel="noreferrer" className="btn max-w-full break-all !py-1 !font-normal">{n.replace(/[-_]+/g," ").trim()}</a>)}</div></div>)}</div>
        </section>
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

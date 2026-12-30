"use client";
import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import Projects from "@/components/Projects";
import { profile as me, archive, experience, publications, stack, icons } from "@/data/portfolio";

export default function Home() {
  const [light, setLight] = useState(false);
  const [tab, setTab] = useState("Organisasi");
  const [copied, setCopied] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 p-3">
          <a href="#" className="font-extrabold">👨‍🚀 davi.dev ✨</a>
          <div className="order-last flex w-full justify-center gap-6 text-sm text-muted md:order-none md:w-auto">
            {["About", "Projects", "Skills", "Resume", "Contact"].map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-ink">{n}</a>
            ))}
          </div>
          <button
            aria-label="Ganti tema"
            className="btn !px-2"
            onClick={() => { document.documentElement.classList.toggle("light", !light); setLight(!light); }}
          >
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-8">
        <header id="about" className="space-y-8">
          <div aria-hidden className="galaxy" />
          <div className="grid items-center gap-8 pt-4 md:grid-cols-5">
            <div className="order-last text-center md:order-none md:col-span-3 md:text-left">
              <p className="text-3xl font-extrabold text-blue md:text-4xl">Hi, I’m Davi! 👋</p>
              <h1 className="my-3 text-3xl font-extrabold leading-tight md:text-5xl">A Cheerful Programmer Crafting AI &amp; Software Magic</h1>
              <p className="text-muted">Machine Learning &amp; Data Science enthusiast and Fullstack Developer, turning data and code into delightful experiences ✨</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
                {["🚀 Machine Learning", "💻 Fullstack", "🌌 Star Gazer"].map(t => (
                  <span key={t} className="btn !py-1">{t}</span>
                ))}
              </div>
            </div>
            <div className="relative mx-auto w-60 md:col-span-2 md:w-72">
              <div aria-hidden className="absolute -inset-3 -rotate-12 scale-y-50 rounded-full border-2 border-violet-400/50" />
              <img src="/images/profile-davi.webp" alt={me.name} className="relative aspect-square w-full rounded-full object-cover shadow-[0_0_70px_-10px_#7c3aed]" />
              {["left-0 top-2", "right-0 top-8", "-left-4 bottom-10", "right-4 -bottom-2"].map(p => (
                <span key={p} aria-hidden className={`twinkle absolute text-2xl text-amber-300 ${p}`}>✦</span>
              ))}
            </div>
          </div>

          <div id="resume" className="card border-violet-500/50 shadow-[0_0_40px_-18px_#7c3aed]">
            <h2 className="text-xl font-bold">📄 Resume &amp; Portfolio</h2>
            <p className="text-sm text-muted">Explore my full credentials and case studies</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <a href="/Portfolio_Davi.pdf" target="_blank" className="card flex items-center gap-3 !p-4 hover:border-blue">
                <span className="text-2xl">📂</span>
                <span><b className="block">View Portfolio (PDF)</b><span className="text-sm text-muted">Selected projects &amp; case studies</span></span>
              </a>
              <a href="/CV_Davi.pdf" download className="card flex items-center gap-3 !p-4 hover:border-blue">
                <span className="text-2xl">⬇️</span>
                <span><b className="block">Download CV / Resume</b><span className="text-sm text-muted">Career, tech stack &amp; experience</span></span>
              </a>
            </div>
            <p className="mt-4 text-center text-sm text-muted">🔒 Looking for full-time ML/AI roles. Open to collaborate.</p>
          </div>
        </header>

        <Projects />

        <section id="repos">
          <h2 className="h2">Semua repository</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {archive.map(([g, r]) => (
              <div key={g} className="card">
                <h3 className="mb-3 font-bold">{g}</h3>
                <div className="flex flex-wrap gap-2">
                  {r.split(" ").map(n => (
                    <a key={n} href={`${me.github}/${n}`} target="_blank" rel="noreferrer" className="btn max-w-full break-all !py-1 !font-normal">
                      {n.replace(/[-_]+/g, " ").trim()}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2 className="h2">Experience &amp; Achievements</h2>
          <div className="mb-4 flex flex-wrap gap-2">
            {Object.keys(experience).map(k => (
              <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`btn ${tab === k ? "border-blue bg-blue text-white" : ""}`}>{k}</button>
            ))}
          </div>
          <ol className="card space-y-5">
            {experience[tab].map(([t, d, x]) => (
              <li key={t} className="border-l-2 border-blue pl-4">
                <p className="font-bold">{t}</p>
                <p className="text-sm text-sky [.light_&]:text-blue">{d}</p>
                <p className="text-muted">{x}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="research">
          <h2 className="h2">Research &amp; Publications</h2>
          <div className="space-y-3">
            {publications.map(([v, t, u]) => (
              <article key={t} className="card">
                <p className="text-sm text-muted">{v}</p>
                <h3 className="font-bold">{t}</h3>
                {u && <a href={u} target="_blank" rel="noreferrer" className="text-sm text-blue underline">Baca artikel</a>}
              </article>
            ))}
          </div>
        </section>

        <div id="skills" className="overflow-hidden" aria-label={stack.join(", ")}>
          <div className="flex w-max animate-marquee">
            {[...stack, ...stack].map((s, i) => (
              <span key={i} className="btn mr-3 whitespace-nowrap">
                <img src={`https://cdn.jsdelivr.net/npm/simple-icons@9.21.0/icons/${icons[s]}.svg`} alt="" className="h-6 w-6 rounded bg-white p-1" />
                {s}
              </span>
            ))}
          </div>
        </div>

        <footer id="contact" className="card text-center md:p-12">
          <h2 className="h2">Let’s Collaborate</h2>
          <p className="mb-6 text-muted">Terbuka untuk kolaborasi riset dan proyek teknologi.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="btn bg-blue text-white" onClick={() => navigator.clipboard.writeText(me.email).then(() => setCopied(true))}>
              {copied ? "Email tersalin" : "Salin email"}
            </button>
            <a className="btn" href={`mailto:${me.email}`}>Email</a>
            <a className="btn" href={me.wa}>WhatsApp</a>
            <a className="btn" href={me.linkedin}>LinkedIn</a>
            <a className="btn" href={me.github}>GitHub</a>
          </div>
        </footer>
      </main>
    </>
  );
}
"use client";
import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { en } from "@/data/en";
import Business from "@/components/Business";
import Projects from "@/components/Projects";
import { profile as me, projects, experience, publications, stack, icons } from "@/data/portfolio";
export default function Home() {
  const [light, setLight] = useState(false);
  const [tab, setTab] = useState("Pekerjaan");
  const [copied, setCopied] = useState(false);
  const [isEn, setEn] = useState(false);
  const L = (id: string, e: string) => (isEn ? e : id);
  const tr = (x: string) => (isEn ? en[x] ?? x : x);
  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 p-3">
          <a href="#" className="font-extrabold">👨‍🚀 davi.dev ✨</a>
          <div className="order-last flex w-full flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-muted md:order-none md:w-auto">{[["about", "Tentang", "About"], ["resume", "Resume", "Resume"], ["projects", "Proyek", "Projects"], ["business", "Bisnis", "Business"], ["experience", "Pengalaman", "Experience"], ["research", "Riset", "Research"], ["skills", "Keahlian", "Skills"], ["contact", "Kontak", "Contact"]].map(([h,i,e]) => <a key={h} href={`#${h}`} className="hover:text-ink">{L(i,e)}</a>)}</div>
          <div className="flex gap-2">
            <select aria-label="Bahasa / Language" className="btn ml-auto bg-card !px-2 md:ml-0" value={isEn ? "en" : "id"} onChange={e => setEn(e.target.value === "en")}><option value="id">🇮🇩 Indonesia</option><option value="en">🇬🇧 English</option></select>
            <button aria-label="Ganti tema" className="btn !px-2" onClick={() => { document.documentElement.classList.toggle("light", !light); setLight(!light); }}>{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
            
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl space-y-20 px-4 py-8">
        <header id="about" className="space-y-8">
          <div aria-hidden className="galaxy" />
          <div className="grid items-center gap-8 pt-4 md:grid-cols-5">
            <div className="order-last text-center md:order-none md:col-span-3 md:text-left">
              <p className="text-3xl font-extrabold text-blue md:text-4xl">{L("Halo, aku Davi! 👋", "Hi, I’m Davi! 👋")}</p>
              <h1 className="my-3 text-3xl font-extrabold leading-tight md:text-5xl">{L("Mengubah Data Menjadi Keputusan Bisnis", "Turning Data into Business Decisions")}</h1>
              <p className="text-muted">{L("Peminat Data & Business Intelligence dengan kemampuan AI/ML dan full-stack.", "Data & Business Intelligence enthusiast with AI/ML and full-stack skills.")}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">{["📊 Data & BI","💼 Business Analysis","🤖 Machine Learning"].map(t => <span key={t} className="btn !py-1">{tr(t)}</span>)}</div>
            </div>
            <div className="relative mx-auto w-60 md:col-span-2 md:w-72">
              <div aria-hidden className="absolute -inset-3 -rotate-12 scale-y-50 rounded-full border-2 border-violet-400/50" />
              <img src="/images/profile-davi.webp" alt={me.name} className="relative aspect-square w-full rounded-full object-cover shadow-[0_0_70px_-10px_#7c3aed]" />
              {["left-0 top-2","right-0 top-8","-left-4 bottom-10","right-4 -bottom-2"].map(p => <span key={p} aria-hidden className={`twinkle absolute text-2xl text-amber-300 ${p}`}>✦</span>)}
            </div>
          </div>
          <div id="resume" className="card border-violet-500/50 shadow-[0_0_40px_-18px_#7c3aed]">
            <h2 className="text-xl font-bold">📄 {L("Resume & Portofolio", L("Resume & Portofolio", "Resume & Portfolio"))}</h2>
            <p className="text-sm text-muted">{L("Lihat kredensial dan studi kasus saya", "Explore my full credentials and case studies")}</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">{[["📂",L("Lihat Portofolio (PDF)", "View Portfolio (PDF)"),L("Proyek pilihan dan studi kasus", "Selected projects & case studies"),"/Portfolio_Davi.pdf"],["⬇️",L("Unduh CV / Resume", "Download CV / Resume"),L("Karier, teknologi, dan pengalaman", "Career, tech stack & experience"),"/CV_Davi.pdf"]].map(([i,t,d,u]) => <a key={t} href={u} {...(t.startsWith("Down") ? { download: true } : { target: "_blank" })} className="card flex items-center gap-3 !p-4 hover:border-blue"><span className="text-2xl">{i}</span><span><b className="block">{t}</b><span className="text-sm text-muted">{d}</span></span></a>)}</div>
            <p className="mt-4 text-center text-sm text-muted">{L("🔒 Terbuka untuk posisi Data, BI & Business Analyst.", "🔒 Open to Data, BI & Business Analyst roles.")}</p>
          </div>
        </header>
        <Projects tr={tr} />
        
        <Business L={L} />
        <section id="experience">
          <h2 className="h2">{L("Pengalaman & Penghargaan", "Experience & Achievements")}</h2>
          <div className="mb-4 flex flex-wrap gap-2">{Object.keys(experience).map(k => <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`btn ${tab === k ? "border-blue bg-blue text-white" : ""}`}>{tr(k)}</button>)}</div>
          <ol className="card space-y-5">{experience[tab].map(([t,d,x]) => <li key={t} className="border-l-2 border-blue pl-4"><p className="font-bold">{t}</p><p className="text-sm text-sky [.light_&]:text-blue">{tr(d)}</p><p className="text-muted">{tr(x)}</p></li>)}</ol>
        </section>
        <section id="research">
          <h2 className="h2">{L("Riset & Publikasi", "Research & Publications")}</h2>
          <div className="space-y-3">{publications.map(([v,t,u]) => <article key={t} className="card"><p className="text-sm text-muted">{v}</p><h3 className="font-bold">{t}</h3>{u && <a href={u} target="_blank" rel="noreferrer" className="text-sm text-blue underline">{u.includes("ieee") ? L("Baca paper di IEEE Xplore ↗", "Read the paper on IEEE Xplore ↗") : L("Baca artikel", "Read article")}</a>}</article>)}</div>
        </section>
        <section id="skills">
          <h2 className="h2">{L("Keahlian", "Skills")}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{[["Data & BI","Power BI, Excel, Stata, analisis dan visualisasi data"],["Business Analysis","Business case, analisis masalah, penyusunan solusi"],["Apps & Automation","Power Apps, Power Automate, SharePoint, Python"],["AI & Web","Machine learning, NLP, Laravel, FastAPI, Next.js"]].map(([t,x]) => <div key={t} className="card"><h3 className="font-bold">{tr(t)}</h3><p className="mt-1 text-sm text-muted">{tr(x)}</p></div>)}</div>
        </section>
        <div className="overflow-hidden" aria-label={stack.join(", ")}><div className="flex w-max animate-marquee">{[...stack,...stack].map((s,i) => <span key={i} className="btn mr-3 whitespace-nowrap">{icons[s] && <img src={`/icons/${icons[s]}.svg`} alt="" className="h-6 w-6 rounded bg-white p-0.5" />}{s}</span>)}</div></div>
        <footer id="contact" className="card text-center md:p-12">
          <h2 className="h2">{L("Mari Berkolaborasi", "Let’s Collaborate")}</h2>
          <p className="mb-6 text-muted">{L("Terbuka untuk kolaborasi riset dan proyek teknologi.", "Open to research and technology collaborations.")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="btn bg-blue text-white" onClick={() => navigator.clipboard.writeText(me.email).then(() => setCopied(true))}>{copied ? L("Email tersalin", "Email copied") : L("Salin email", "Copy email")}</button>
            <a className="btn" target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${me.email}`}>Email</a><a className="btn" href={me.wa}>WhatsApp</a><a className="btn" href={me.linkedin}>LinkedIn</a><a className="btn" href={me.github}>GitHub</a>
          </div>
        </footer>
        <p className="border-t border-line pt-6 text-center text-sm text-muted">© {new Date().getFullYear()} Davi Sulaiman. {L("Hak cipta dilindungi.", "All rights reserved.")}</p>
      </main>
    </>
  );
}

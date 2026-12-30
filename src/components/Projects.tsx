"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { projects, archive, profile, type Project } from "@/data/portfolio";
const WEB = ["Tubes-PBKK-Sistem-Kelola-Pengaduan-Pemerintah-Sederhana-", "SI-SURAT", "Laprak-5"];
export default function Projects({ tr }: { tr: (s: string) => string }) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", esc);
    document.body.style.overflow = open ? "hidden" : "";
    return () => removeEventListener("keydown", esc);
  }, [open]);
  return (
    <section id="projects">
      <h2 className="h2">{tr("Proyek")}</h2>
      <div className="mb-6 flex flex-wrap gap-2">
        {["All", "AI, Data & BI", "Web"].map(f => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`btn ${filter === f ? "border-blue bg-blue text-white" : ""}`}>{f === "All" ? tr("Semua") : f}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.filter(x => filter === "All" || x.category === filter).map(x => (
          <motion.button layout key={x.id} whileHover={{ y: -4 }} onClick={() => setOpen(x)} className="card overflow-hidden !p-0 text-left hover:border-blue">
            <svg viewBox="0 0 320 110" aria-hidden className="w-full bg-gradient-to-br from-violet-500/20 to-sky/10">
              <polyline points="40,80 95,35 160,60 215,25 280,70" fill="none" stroke="currentColor" opacity=".3" />
              {[[40,80],[95,35],[160,60],[215,25],[280,70]].map(([cx,cy]) => <text key={cx} x={cx} y={cy + 6} textAnchor="middle" fontSize="18" fill="#fbbf24">★</text>)}
            </svg>
            <div className="p-5"><p className="text-sm text-sky">{[x.category, tr(x.period)].filter(Boolean).join(", ")}</p><h3 className="my-2 font-bold">{tr(x.title)}</h3><p className="text-sm text-muted">{tr(x.summary)}</p></div>
          </motion.button>
        ))}
        {archive.filter(([r]) => filter === "All" || (filter === "Web") === WEB.includes(r)).map(([repo, name, id, en]) => (
          <motion.a layout key={repo} whileHover={{ y: -4 }} href={`${profile.github}/${repo}`} target="_blank" rel="noreferrer" className="card hover:border-blue">
            <p className="text-sm text-sky">{WEB.includes(repo) ? "Web" : "AI, Data & BI"} · GitHub ↗</p><h3 className="my-2 font-bold">{name}</h3><p className="text-sm text-muted">{tr("Semua") === "All" ? en : id}</p>
          </motion.a>
        ))}
      </motion.div>
      {typeof document !== "undefined" && createPortal(
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
            <motion.div role="dialog" aria-modal="true" aria-label={open.title} initial={{ y: 24 }} animate={{ y: 0 }} onClick={e => e.stopPropagation()} className="card max-h-[90vh] w-full max-w-2xl overflow-y-auto !bg-card">
              <button autoFocus onClick={() => setOpen(null)} aria-label="Tutup" className="btn float-right !px-2"><X size={18} /></button>
              <h3 className="mb-4 pr-12 text-xl font-bold">{tr(open.title)}</h3>
              {open.image && <img src={open.image} alt={`Tangkapan layar ${open.title}`} className="mb-4 w-full rounded-xl bg-white" />}
              {open.gallery && <div className="mb-4 space-y-3">{open.gallery.map(src => <img key={src} src={src} alt="" onError={e => (e.currentTarget.style.display = "none")} className="w-full rounded-xl border border-line" />)}<p className="text-sm text-muted">{tr("🔒 Aplikasi internal. Kode sumber tidak dipublikasikan.")}</p></div>}
              <h4 className="font-semibold">{tr("Latar belakang")}</h4><p className="mb-3 text-muted">{tr(open.problem)}</p>
              <h4 className="font-semibold">{tr("Solusi")}</h4><p className="mb-3 text-muted">{tr(open.solution)}</p>
              <ul className="mb-3 text-cyan [.light_&]:text-blue">{open.metrics.map(m => <li key={m}>{tr(m)}</li>)}</ul>
              <p className="mb-4 text-sm text-muted">{open.techStack.join(", ")}</p>
              <div className="flex flex-wrap gap-2">
                {([["GitHub", open.githubUrl], ["Demo", open.demoUrl], ["Paper", open.paperUrl]] as const).map(([l, u]) => u && <a key={l} href={u} target="_blank" rel="noreferrer" className="btn">{l}</a>)}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </section>
  );
}

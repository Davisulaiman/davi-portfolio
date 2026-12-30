const cases = [
  ["greenstep", "BRI GreenStep 2027", "BRIGAMA IBCC 2026", "Top 20 · Team Leader", "Lapisan transisi hijau untuk UMKM di atas produk BRI yang sudah ada, dengan studi kasus Bengkulu.", "A green transition layer for MSMEs on top of existing BRI products, with a Bengkulu case study.", "Business Model Canvas · Pricing · Risk"],
  ["trilemma", "Reconciling the SME Ecosystem Trilemma", "BRIGAMA IBCC 2026", "Business Case", "Strategi orkestrasi ekosistem UMKM dengan proyeksi pilot 12 bulan dan analisis kelayakan 3 tahun.", "An MSME ecosystem orchestration strategy with a 12-month pilot projection and 3-year feasibility analysis.", "ROI · BCR · Scenario Analysis"],
  ["tresemme", "TRESemmé: Lower the Entry Ticket", "Billions 2026 IBCC", "Semifinal Round", "Merebut kembali pangsa pasar lewat kemasan dan harga per kanal tanpa memotong harga.", "Winning back share with channel-specific packs and pricing, without price cuts.", "SCQA · Five Forces · STP · 4P"],
  ["pepsodent", "Pepsodent: Digital Commerce", "Billions 2026 IBCC", "Preliminary Round", "Transformasi digital commerce dari persaingan harga menuju nilai.", "Shifting digital commerce from price-driven to value-driven.", "VRIO · Business Model Canvas"],
  ["bakti", "BAKTI PRODUKTIF", "SIAP Impact 2026", "Top 9 Finalist", "Buku BAKTI: satu laporan uang untuk dua generasi.", "Buku BAKTI: one money report for two generations.", "Persona · Pitch Deck"],
];
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
export default function Business({ L }: { L: (id: string, en: string) => string }) {
  const [open, setOpen] = useState<string[] | null>(null);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", esc);
    document.body.style.overflow = open ? "hidden" : "";
    return () => removeEventListener("keydown", esc);
  }, [open]);
  return (
    <section id="business">
      <h2 className="h2">{L("Studi Kasus Bisnis", "Business Case Studies")}</h2>
      <p className="-mt-4 mb-6 text-muted">{L("Karya tim untuk kompetisi. Angka di dalamnya adalah estimasi, bukan hasil implementasi.", "Team work for competitions. Figures are estimates, not implemented results.")}</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cases.map(c => { const [img, title, event, result, id, en, tools] = c; return (
          <button key={img} onClick={() => setOpen(c)} className="card overflow-hidden !p-0 text-left hover:border-blue">
            <img src={`/images/business/${img}.webp`} alt={title} loading="lazy" className="aspect-video w-full bg-white object-contain" />
            <div className="p-5">
              <p className="text-sm font-semibold text-blue">{event} · {result}</p>
              <h3 className="my-2 font-bold">{title}</h3>
              <p className="text-sm text-muted">{L(id, en)}</p>
              <p className="mt-3 text-xs text-muted">{tools}</p>
            </div>
          </button>
        ); })}
      </div>
    {open && createPortal(
        <div onClick={() => setOpen(null)} className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div role="dialog" aria-modal="true" aria-label={open[1]} onClick={e => e.stopPropagation()} className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto">
            <button autoFocus onClick={() => setOpen(null)} className="btn float-right">✕</button>
            <p className="text-sm font-semibold text-blue">{open[2]} · {open[3]}</p>
            <h3 className="my-2 text-xl font-bold">{open[1]}</h3>
            <img src={`/images/business/${open[0]}.webp`} alt={open[1]} className="my-3 w-full rounded-xl bg-white" />
            <p className="text-muted">{L(open[4], open[5])}</p>
            <p className="mt-3 text-sm text-muted">{open[6]}</p>
          </div>
        </div>, document.body)}
    </section>
  );
}

export default function Flags({ isEn }: { isEn: boolean }) {
  const cls = (on: boolean) => `h-4 w-6 rounded-sm ring-1 ring-line ${on ? "" : "opacity-35"}`;
  return (
    <>
      <svg viewBox="0 0 6 4" className={cls(!isEn)} role="img" aria-label="Indonesia"><path fill="#fff" d="M0 0h6v4H0z" /><path fill="#ce1126" d="M0 0h6v2H0z" /></svg>
      <svg viewBox="0 0 60 40" className={cls(isEn)} role="img" aria-label="English"><path fill="#012169" d="M0 0h60v40H0z" /><path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" /><path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40" /><path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" /><path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" /></svg>
    </>
  );
}

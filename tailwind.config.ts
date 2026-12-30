import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default { content: ["./src/**/*.{ts,tsx}"], theme: { extend: {
  colors: { bg: v("bg"), card: v("card"), line: v("line"), ink: v("ink"), muted: v("muted"), blue: "#4F6BED", sky: "#6B83F0", cyan: "#8FA2F5" },
  fontFamily: { sans: ["var(--font)", "sans-serif"] },
  animation: { marquee: "m 30s linear infinite" }, keyframes: { m: { to: { transform: "translateX(-50%)" } } },
} } } satisfies Config;

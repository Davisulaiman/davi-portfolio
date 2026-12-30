import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font" });
const title = "Davi Sulaiman | Data, BI & Business Analyst";
const description = "Portofolio Davi Sulaiman: proyek AI, data science, full-stack, dan publikasi riset.";
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-davi-sulaiman.vercel.app"), // ganti dengan domain Anda
  title, description, openGraph: { title, description, images: ["/images/profile-davi.webp"], type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="id" suppressHydrationWarning><body className={font.variable}>{children}</body></html>;
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font" });
const title = "Davi Sulaiman | AI Engineer & Data Scientist";
const description = "Portofolio Davi Sulaiman: proyek AI, data science, full-stack, dan publikasi riset.";
export const metadata: Metadata = {
  metadataBase: new URL("https://davi-portfolio.vercel.app"), // ganti dengan domain Anda
  title, description, openGraph: { title, description, images: ["/images/profile-davi.webp"], type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="id" suppressHydrationWarning><body className={font.variable}>{children}</body></html>;
}

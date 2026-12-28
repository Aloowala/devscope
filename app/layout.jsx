import { Figtree, Urbanist } from "next/font/google";
import Header from "@/components/ui/Header";
import "./globals.css";

const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata = {
  title: "BriefReady",
  description: "Paste a client's message. See what is confirmed, what is unclear and what is missing.",
};

export default function RootLayout({ children }) {
  return (
    // Browser extensions add their own attributes to <html> before React starts. That is not our mismatch.
    <html lang="en" className={`${urbanist.variable} ${figtree.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="t-body-m flex min-h-dvh flex-col">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
      </body>
    </html>
  );
}

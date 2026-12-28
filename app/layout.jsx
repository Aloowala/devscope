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
    <html lang="en" className={`${urbanist.variable} ${figtree.variable} antialiased`}>
      <body className="min-h-dvh">
        <Header />
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 print:p-0">{children}</main>
      </body>
    </html>
  );
}

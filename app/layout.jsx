import { Anton, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/ui/Header";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const plex = IBM_Plex_Mono({ variable: "--font-plex", weight: ["500", "700"], subsets: ["latin"] });

export const metadata = {
  title: { default: "DevScope: turn a client message into a clear brief", template: "%s | DevScope" },
  description: "Paste a client's message. See what is confirmed, what is unclear and what is missing, and ask the client.",
};

export default function RootLayout({ children }) {
  return (
    // Browser extensions add their own attributes to <html> before React starts. That is not our mismatch.
    <html lang="en" className={`${anton.variable} ${plex.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="t-body flex min-h-dvh flex-col">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
      </body>
    </html>
  );
}

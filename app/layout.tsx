import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REWIND — Developer Time Capsule",
  description: "An interactive documentary of a developer’s year. Private review candidate using public-source records; entrant approval pending.",
  robots: { index: false, follow: false },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}

import type { Metadata } from "next";
import "@fontsource/inter";
import "@fontsource/playfair-display";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Little Bot — Professional Virtual Assistant Services | $15/hr",
  description: "Your Reliable Remote Virtual Assistant from Honduras. Fast, reliable virtual assistance for busy entrepreneurs. Email, scheduling, research, and more — handled perfectly.",
  keywords: "virtual assistant, Honduras, VA, email management, calendar scheduling, data entry, lead generation, $15/hr",
  authors: [{ name: "Your Little Bot" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Your Little Bot — Professional Virtual Assistant Services | $15/hr",
    description: "Your Reliable Remote Virtual Assistant from Honduras. Fast, reliable virtual assistance for busy entrepreneurs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

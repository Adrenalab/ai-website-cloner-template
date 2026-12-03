import type { Metadata } from "next";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/inter";
import "./globals.css";
import "@/components/sites/sekra/sekra.css";

export const metadata: Metadata = {
  title: "Sekra — Move first",
  description:
    "Sekra builds precision systems for people who move first. Calm until it counts. Exact when it does.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}

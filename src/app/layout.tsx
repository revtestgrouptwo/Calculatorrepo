import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Vachan — Christian matrimony, with intention",
  description:
    "A thoughtful Christian matrimonial community for meaningful introductions across India.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

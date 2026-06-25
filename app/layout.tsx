import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ostoja Bukowo 6/1 | Domek nad jeziorem Kaszuby",
  description: "Nowoczesny 8-osobowy domek nad jeziorem Gwiazda w sercu Kaszub. Komfortowe zakwaterowanie, rowery wodne, bliskość natury. 500 zł / doba.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}

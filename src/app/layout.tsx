import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nellies Katte Pasning",
  description:
    "Book professionel kattepassning hos Nellie. Kærlig omsorg for din kat mens du er væk.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-stone-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}

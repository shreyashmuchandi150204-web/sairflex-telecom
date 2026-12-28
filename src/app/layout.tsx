import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sairflex Telecom",
  description:
    "Fast, reliable mobile and broadband solutions for businesses and individuals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
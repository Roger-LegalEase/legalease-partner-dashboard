import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ask Wilma by LegalEase",
  description: "A warm, jurisdiction-aware legal document assistant."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

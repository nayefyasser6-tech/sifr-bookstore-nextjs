import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store";
import { Footer, Header } from "@/components/ui";

export const metadata: Metadata = {
  title: "SIFR Books — Books worthy of your taste",
  description: "A warm little bookstore for world classics, science, history, philosophy, technology and children's tales — in English and Arabic, paperback and e-book.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}

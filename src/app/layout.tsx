import "./globals.css";
import type { Metadata, Viewport } from "next";
import { wotfard } from "styles/fonts";

const description =
  "I work as an AI engineer in Brussels, focused on shipping agents you can trust in production. On the side, I like building tools for learning and thinking creatively.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rurangiza.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Arsène Rurangiza",
    template: "%s | Arsène Rurangiza",
  },
  description,
  openGraph: {
    title: "Arsène Rurangiza",
    description,
    url: "/",
    type: "website",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={wotfard.className}>
      <body className="relative min-h-dvh">
        <main className="isolate mx-auto max-w-[67.5rem] px-5.5 pt-10 pb-16 md:px-9 md:pt-18 md:pb-24 lg:px-14">
          {children}
        </main>
      </body>
    </html>
  );
}

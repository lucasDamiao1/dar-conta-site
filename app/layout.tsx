import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Espaço DarConta | Psicologia em Curitiba",
  description:
    "Consultório de psicologia em Curitiba com Diego e Raika Mello. Um espaço de escuta, cuidado e elaboração para quem sente que não precisa carregar tudo sozinho.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Espaço DarConta | Psicologia em Curitiba",
    description:
      "Um espaço de escuta profissional, acolhedora e sensível à integralidade da vida.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

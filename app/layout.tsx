import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mostakim — Personal Portfolio",
    template: "%s | Mostakim",
  },
  description: "A personal space for writing, creative work, projects and ideas.",
  metadataBase: new URL("https://itsmustakimart-web.github.io"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}

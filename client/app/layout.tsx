import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PigPunk MMO",
  description: "A persistent micro-voxel planet-hopping MMO."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}

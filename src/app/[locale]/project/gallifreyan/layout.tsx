import type { Metadata } from "next";
import localFont from "next/font/local";

const linearGallifreyan = localFont({
  src: "../../../../../public/assets/gallifreyan/Linear_Gallifreyan_V3.ttf",
  variable: "--font-gallifreyan",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gallifreyan | Alessandro Cardoso",
  description:
    "Aprenda a ler Gallifreyan e traduza texto para o alfabeto fictício de Doctor Who.",
};

export default function GallifreyanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={linearGallifreyan.variable}>{children}</div>;
}

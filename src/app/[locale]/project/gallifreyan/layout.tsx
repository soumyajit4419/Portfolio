import type { Metadata } from "next";
import localFont from "next/font/local";
import { getTranslations } from "next-intl/server";

const linearGallifreyan = localFont({
  src: "../../../../../public/assets/gallifreyan/Linear_Gallifreyan_V3.ttf",
  variable: "--font-gallifreyan",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GallifreyanPage" });

  return {
    title: `Gallifreyan | Alessandro Cardoso`,
    description: t("paragraph3"),
  };
}

export default function GallifreyanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={linearGallifreyan.variable}>{children}</div>;
}

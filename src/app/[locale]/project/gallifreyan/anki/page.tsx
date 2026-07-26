import { setRequestLocale } from "next-intl/server";
import GallifreyanAnki from "@/components/Gallifreyan/GallifreyanAnki";

export default async function GallifreyanAnkiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="relative pt-[150px] pb-16 text-white w-full">
      <div className="max-w-3xl mx-auto px-6">
        <GallifreyanAnki />
      </div>
    </div>
  );
}

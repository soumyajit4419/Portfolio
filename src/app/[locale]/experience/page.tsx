import { setRequestLocale } from "next-intl/server";
import Experience from "@/components/Experience/Experience";

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Experience />;
}

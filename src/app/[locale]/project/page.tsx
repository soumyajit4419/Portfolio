import { setRequestLocale } from "next-intl/server";
import Projects from "@/components/Projects/Projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Projects />;
}

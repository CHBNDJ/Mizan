"use client";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

const ARTICLE_URL =
  "https://www.visa-algerie.com/avocat-notaire-traducteur-cette-plateforme-veut-simplifier-les-demarches-de-la-diaspora-en-algerie/";

export default function PressBanner() {
  const t = useTranslations("home.press");
  return (
    <a
      href={ARTICLE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-0 left-0 right-0 z-[1000] flex h-10 items-center justify-center gap-2 bg-[#04342C] px-4 text-center text-xs font-medium text-[#E1F5EE] transition-colors hover:bg-[#0a4c3f] sm:text-sm"
    >
      <span>{t("banner")}</span>
      <span className="inline-flex items-center rounded bg-white px-1.5 py-0.5 font-bold text-[#04342C]">
        <img src="/tsa-logo.png" alt="TSA" className="h-3.5 w-auto sm:h-4" />
      </span>
      <ArrowRight className="h-3.5 w-3.5 flex-shrink-0" />
    </a>
  );
}

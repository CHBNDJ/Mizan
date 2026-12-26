"use client";
import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";

const ARTICLE_URL =
  "https://www.visa-algerie.com/avocat-notaire-traducteur-cette-plateforme-veut-simplifier-les-demarches-de-la-diaspora-en-algerie/";

export default function PressSection() {
  const t = useTranslations("home.press");
  return (
    <div className="flex justify-center mb-8 sm:mb-10">
      <a
        href={ARTICLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm shadow-sm backdrop-blur transition-all hover:border-teal-400 hover:shadow-md dark:border-[#2a2a2c] dark:bg-[#1c1c1e] dark:hover:border-[#6fcf9f]"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#A8A8A6]">
          {t("label")}
        </span>
        <span className="font-bold text-slate-800 dark:text-[#F5F5F4]">TSA</span>
        <ExternalLink className="h-3.5 w-3.5 text-teal-600 transition-transform group-hover:translate-x-0.5 dark:text-[#6fcf9f]" />
      </a>
    </div>
  );
}

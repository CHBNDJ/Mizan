"use client";
import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";

const ARTICLE_URL =
  "https://www.visa-algerie.com/avocat-notaire-traducteur-cette-plateforme-veut-simplifier-les-demarches-de-la-diaspora-en-algerie/";

export default function PressSection() {
  const t = useTranslations("home.press");
  return (
    <section className="press-section px-4 py-12 sm:py-14">
      <div className="max-w-3xl mx-auto">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-[#6fcf9f] mb-5">
          {t("label")}
        </p>
        <a
          href={ARTICLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white dark:bg-[#1c1c1e] border border-slate-200 dark:border-[#2a2a2c] rounded-2xl p-6 transition-all hover:border-teal-300 dark:hover:border-[#6fcf9f] hover:shadow-md"
        >
          <p className="text-sm font-bold text-slate-800 dark:text-[#F5F5F4] mb-2">TSA</p>
          <p className="text-base italic leading-relaxed text-slate-700 dark:text-[#E8E8E6] mb-3">
            {t("title")}
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 dark:text-[#6fcf9f]">
            {t("cta")} <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}

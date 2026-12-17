import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { localizeNews, useI18n } from "../Langue";

export default function NewsTeaserCard({ article }) {
  const { locale } = useI18n();
  const localized = localizeNews(locale, article);
  return (
    <Link
      href={`/news/${article.id}`}
      className="group block overflow-hidden border border-line rounded-2xl bg-white transition-all duration-300 ease-out-smooth hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(11,31,58,0.1)]"
    >
      <div className="relative h-[205px] overflow-hidden">
        <img
          src={article.image}
          alt={localized.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[550ms] ease-out-smooth group-hover:scale-[1.06]"
        />
      </div>
      <div className="p-5">
        <div className="text-coral text-[11px] font-extrabold uppercase tracking-[0.12em]">
          {localized.category} · {localized.date}
        </div>
        <h3 className="mt-[9px] mb-[11px] font-serif text-[27px] leading-[0.95] font-semibold">
          {localized.title}
        </h3>
        <p className="mt-[13px] mb-4 text-muted text-[13px] leading-[1.6]">{localized.excerpt}</p>
        <span className="text-link">
          {locale === "mg" ? "Hamaky ny lahatsoratra" : "Lire l'article"} <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

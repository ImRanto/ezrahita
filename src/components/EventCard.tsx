import { Link } from "wouter";
import { ArrowRight, MapPin } from "lucide-react";
import { localizeEvent, useI18n } from "../Langue";

export default function EventCard({ event }) {
  const { locale } = useI18n();
  const localized = localizeEvent(locale, event);
  return (
    <Link
      href={`/events/${event.id}`}
      className={`group block overflow-hidden border rounded-2xl transition-all duration-300 ease-out-smooth hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(11,31,58,0.1)] ${
        event.featured ? "border-cobalt bg-cobalt text-white" : "border-line bg-white"
      }`}
    >
      <div className="relative h-[205px] overflow-hidden">
        <img
          src={event.image}
          alt={localized.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[550ms] ease-out-smooth group-hover:scale-[1.06]"
        />
        <div
          className={`absolute top-[14px] left-[14px] grid place-items-center w-[58px] h-[63px] rounded-[10px] shadow-[0_7px_16px_rgba(11,31,58,0.12)] ${
            event.featured ? "text-white bg-cobalt" : "text-ink bg-white"
          }`}
        >
          <strong className="font-serif text-[28px] leading-[0.75] font-semibold">{event.day}</strong>
          <small className="mt-1 text-coral text-[9px] font-extrabold tracking-[0.12em]">
            {localized.month}
          </small>
        </div>
      </div>
      <div className="p-5">
        <div className="text-coral text-[11px] font-extrabold uppercase tracking-[0.12em]">
          {event.featured ? (locale === "mg" ? "Ho avy · " : "À venir · ") : ""}{localized.type}
        </div>
        <h3 className="mt-[9px] mb-[11px] font-serif text-[27px] leading-[0.95] font-semibold">{localized.title}</h3>
        <div className={`flex items-center gap-1.5 text-[13px] ${event.featured ? "text-white/75" : "text-muted"}`}>
          <MapPin size={13} /> {localized.location}
        </div>
        <p className={`mt-[13px] mb-4 text-[13px] leading-[1.6] ${event.featured ? "text-white/75" : "text-muted"}`}>{localized.description}</p>
        <span className={event.featured ? "inline-flex items-center gap-1.5 text-coral text-[13px] font-bold" : "text-link"}>
          {locale === "mg" ? "Hijery ny zava-nitranga" : "Voir l'événement"} <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

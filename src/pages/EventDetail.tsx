import { useRoute } from "wouter";
import { ArrowRight, MapPin } from "lucide-react";
import Layout from "../components/Layout";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import NotFound from "./NotFound";
import { getEvent } from "../data";
import { localizeEvent, useI18n } from "../Langue";

export default function EventDetail() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const [, params] = useRoute<{ id: string }>("/events/:id");
  const event = getEvent(params ? params.id : "");
  if (!event) return <NotFound />;

  return (
    <Layout>
      <main className="pt-[150px] pb-[90px] md:pt-[160px] md:pb-[110px]">
        <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
          <BackLink href="/events">{mg ? "Hiverina amin'ny zava-nitranga" : "Retour aux événements"}</BackLink>
          <img
            src={event.image}
            alt={mg ? localizeEvent(locale, event).title : event.title}
            className="w-full h-[45vh] md:h-[min(62vh,650px)] object-cover rounded-[4px_40px_4px_40px]"
          />
          <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-6 lg:gap-20 mt-10 md:mt-[52px]">
            <div>
              <div className="eyebrow">
                {mg ? localizeEvent(locale, event).type : event.type} · {mg ? localizeEvent(locale, event).date : event.date}
              </div>
              <h1 className="mt-3 font-serif text-[clamp(3.2rem,6vw,6.5rem)] leading-[0.92] tracking-[-0.03em] font-semibold">
                {mg ? localizeEvent(locale, event).title : event.title}
              </h1>
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-5 text-muted text-[11px]">
                <MapPin size={15} /> {mg ? localizeEvent(locale, event).location : event.location}
              </div>
              <p className="m-0 text-muted text-[15px] leading-[1.8]">{mg ? localizeEvent(locale, event).description : event.description}</p>
              <p className="mt-[18px] text-muted text-[15px] leading-[1.8]">
                {mg ? "Avia hiara-miaina fotoam-piderana, vavaka ary firahalahiana ao amin'i Kristy miaraka amin'i Ezrahita, ho voninahitr'Andriamanitra. Misokatra ho an'ny rehetra ny fidirana." : "Venez vivre un temps de louange, de prière et de communion fraternelle avec Ezrahita à la gloire de Dieu. L'entrée est libre et ouverte à toutes et tous."}
              </p>
              <Button href="/contact" variant="primary" className="mt-[30px]">
                {mg ? "Hanoratra" : "Nous écrire"} <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

import { useState } from "react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FilterPills from "../components/FilterPills";
import EventCard from "../components/EventCard";
import { events } from "../data";
import { useI18n } from "../Langue";

export default function Events() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const options = mg ? ["Rehetra", "Fampisehoana", "Atrik'asa", "Fankalazana", "Fitsangatsanganana"] : ["Tous", "Concert", "Atelier", "Célébration", "Sortie"];
  const [filter, setFilter] = useState(mg ? "Rehetra" : "Tous");
  const keyMap: Record<string, string> = {
    Rehetra: "Tous", Fampisehoana: "Concert", "Atrik'asa": "Atelier", Fankalazana: "Célébration", Fitsangatsanganana: "Sortie",
  };
  const actualFilter = mg ? (keyMap[filter] ?? "Tous") : filter;
  const filtered = actualFilter === "Tous" ? events : events.filter((event) => event.type === actualFilter);

  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Ao amin'ny fandaharam-potoana" : "À l'agenda"}
          title={
            <>
              {mg ? "Fotoana" : "Des moments"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "ipetrahana iombonana." : "à vivre ensemble."}</span>
            </>
          }
          text={mg ? "Fampisehoana, Atrik'asa, fitsangatsanganana: hitanao ny fihaonana rehetra ho Ezrahita." : "Concerts, ateliers, sorties : retrouvez tous les rendez-vous d'Ezrahita."}
        />
        <section className="py-[55px] md:py-[76px] pb-[85px] md:pb-[120px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <FilterPills options={options} active={filter} onChange={setFilter} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((event) => (
                <EventCard event={event} key={event.id} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

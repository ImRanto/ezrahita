import { useState } from "react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FilterPills from "../components/FilterPills";
import NewsCard from "../components/NewsCard";
import NewsTeaserCard from "../components/NewsTeaserCard";
import { news } from "../data";
import { useI18n } from "../Langue";

export default function News() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const categories = mg
    ? ["Rehetra", "Hetsika", "Fanambarana", "Ao ambadika", "Fampisehoana", "Tantara", "Fiarahamonina"]
    : ["Toutes", "Activités", "Annonces", "Coulisses", "Concerts", "Portraits", "Communauté"];
  const [filter, setFilter] = useState(mg ? "Rehetra" : "Toutes");
  const keys: Record<string, string> = mg ? {
    Rehetra: "Toutes", Hetsika: "Activités", Fanambarana: "Annonces",
    "Ao ambadika": "Coulisses", Fampisehoana: "Concerts", Tantara: "Portraits", Fiarahamonina: "Communauté",
  } : {};
  const actualFilter = mg ? (keys[filter] ?? "Toutes") : filter;
  const filtered = actualFilter === "Toutes" ? news : news.filter((article) => article.category === actualFilter);

  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Gazetin'ny antoko mpihira" : "Le journal du chœur"}
          title={
            <>
              {mg ? "Ireo tantara" : "Les histoires"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "mandrehitra." : "qui résonnent."}</span>
            </>
          }
          text={mg ? "Vaovao, tantara ary ao ambadika : midira amin'ny fiainan'ny fiarahamoninay." : "Actualités, portraits et coulisses : entrez dans la vie de notre communauté."}
          illustration="/images/Jesus/Actualité.png"
          illustrationAlt={mg ? "Sary maneho ny vaovao farany" : "Illustration des actualités"}
          illustrationBackground
        />
        <section className="py-[55px] md:py-[76px] pb-[85px] md:pb-[120px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <FilterPills options={categories} active={filter} onChange={setFilter} />

            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
              {filtered.slice(0, 1).map((article) => (
                <NewsCard article={article} key={article.id} />
              ))}
              <div className="grid gap-5">
                {filtered.slice(1, 3).map((article) => (
                  <NewsCard article={article} small key={article.id} />
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
              {filtered.slice(3).map((article) => (
                <NewsTeaserCard article={article} key={article.id} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

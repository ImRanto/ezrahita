import { useState } from "react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FilterBar from "../components/FilterBar";
import VideoCard from "../components/VideoCard";
import { videos } from "../data";
import { useI18n } from "../Langue";

export default function Videos() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const [periodFilter, setPeriodFilter] = useState(mg ? "Rehetra" : "Toutes");
  const [groupFilter, setGroupFilter] = useState(mg ? "Rehetra" : "Tous");
  const filtered = videos.filter(
    (video) =>
      (periodFilter === "Toutes" || periodFilter === "Rehetra" ||
        (periodFilter === "Anciens" && video.period === "Ancien") ||
        (periodFilter === "Taloha" && video.period === "Ancien") ||
        (periodFilter === "Récents" && video.period === "Récent") ||
        (periodFilter === "Vaovao" && video.period === "Récent")) &&
      (groupFilter === "Tous" || groupFilter === "Rehetra" || video.group === groupFilter)
  );

  const selectGroup = (nextGroup) => {
    setGroupFilter(nextGroup);
    if (nextGroup === "Tous" || nextGroup === "Rehetra") setPeriodFilter(mg ? "Rehetra" : "Toutes");
  };

  const periodOptions = mg ? ["Rehetra", "Taloha", "Vaovao"] : ["Toutes", "Anciens", "Récents"];
  const groupOptions = mg ? ["Rehetra", "Ezrahita", "TAME"] : ["Tous", "Ezrahita", "TAME"];

  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Horonan-tsary avy amin'ny antoko" : "Les vidéos du chœur"}
          title={
            <>
              {mg ? "Ny feonay" : "Nos voix"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "mihetsika." : "en mouvement."}</span>
            </>
          }
          text={mg ? "Hira, fampisehoana ary fahatsiarovana an-tsary: hitanao ireo fotoana manome aina an'i Ezrahita." : "Clips, concerts et souvenirs en vidéo : retrouvez les moments qui font vivre Ezrahita."}
          illustration="/images/Jesus/Video.png"
          illustrationAlt={mg ? "Sary maneho ny horonan-tsary" : "Illustration des vidéos"}
          illustrationBackground
        />
        <section className="py-[55px] md:py-[76px] pb-[85px] md:pb-[120px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            {videos.length > 0 ? (
              <>
                <div className="mb-[35px] flex justify-center">
                  <FilterBar
                    groupOptions={groupOptions}
                    activeGroup={groupFilter}
                    onGroupChange={selectGroup}
                    periodOptions={periodOptions}
                    activePeriod={periodFilter}
                    onPeriodChange={setPeriodFilter}
                  />
                </div>
                {filtered.length > 0 ? (
                  <>
                    <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
                      {filtered.slice(0, 1).map((video) => (
                        <VideoCard video={video} key={video.id} />
                      ))}
                      <div className="grid gap-5">
                        {filtered.slice(1, 3).map((video) => (
                          <VideoCard video={video} small key={video.id} />
                        ))}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
                      {filtered.slice(3).map((video) => (
                        <VideoCard video={video} small key={video.id} />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="grid place-items-center min-h-[260px] text-center">
                    <div>
                      <p className="eyebrow">{mg ? "Ho avy tsy ho ela" : "Bientôt disponible"}</p>
                      <h2 className="mt-3 font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[0.9] font-semibold">
                        {mg ? "Ho avy ny horonan-tsary." : "Les clips arrivent bientôt."}
                      </h2>
                      <p className="max-w-[430px] mt-4 text-muted text-sm leading-[1.7]">
                        {mg ? "Mbola hisy horonan-tsary vaovao tsy ho ela, andao hiaraka aminay." : "De nouveaux clips seront disponibles bientôt, restez avec nous."}
                      </p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="grid place-items-center min-h-[300px] text-center">
                <div>
                  <p className="eyebrow">{mg ? "Ho avy tsy ho ela" : "Bientôt disponible"}</p>
                  <h2 className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.9] font-semibold">
                    {mg ? "Ho avy ny horonan-tsary." : "Les vidéos arrivent."}
                  </h2>
                  <p className="max-w-[430px] mt-4 text-muted text-sm leading-[1.7]">
                    {mg ? "Ho avy eto tsy ho ela ny hira sy fampisehoana an'i Ezrahita." : "Les clips et concerts d'Ezrahita seront bientôt disponibles ici."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </Layout>
  );
}

import { Link } from "wouter";
import { ArrowRight, Award, Heart, Music, Sparkles, Users } from "lucide-react";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import StatStrip from "../components/StatStrip";
import SectionHeading from "../components/SectionHeading";
import MemberCard from "../components/MemberCard";
import EventCard from "../components/EventCard";
import NewsCard from "../components/NewsCard";
import VideoCard from "../components/VideoCard";
import Cta from "../components/Cta";
import Button from "../components/Button";
import VoiceIcon from "../components/VoiceIcon";
import { events, gallery, members, news, videos, voices } from "../data";
import { localizeVoice, useI18n } from "../Langue";

const valuesFr = [
  [Music, "Louange", "Mettre nos voix au service de Dieu et conduire les cœurs vers sa présence."],
  [Sparkles, "Foi", "Grandir dans la Parole, la prière et la confiance en Jésus-Christ."],
  [Users, "Fraternité", "Accueillir chaque personne comme un frère ou une sœur dans la famille de Dieu."],
  [Heart, "Service", "Servir l’Église avec humilité, fidélité et joie, sur scène comme dans la vie."],
  [Award, "Excellence", "Répéter avec sérieux pour offrir une louange sincère et généreuse."],
] as const;

const valuesMg = [
  [Music, "Fiderana", "Apetrakay amin’ny fanompoana an’Andriamanitra ny feonay."],
  [Sparkles, "Finoana", "Mitombo amin’ny Tenin’Andriamanitra sy amin’ny vavaka izahay."],
  [Users, "Firahalahiana", "Mandray ny tsirairay ho mpiray tampo ao amin’ny fianakavian’Andriamanitra."],
  [Heart, "Fanompoana", "Manompo ny Fiangonana amim-panetren-tena sy amim-pifaliana."],
  [Award, "Fahatsarana", "Manao ny tsara indrindra mba hanolorana fiderana marina."],
] as const;

function Hero() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  return (
    <section
      className="relative isolate flex items-center min-h-[640px] md:min-h-[760px] pt-[124px] md:pt-[150px] pb-16 md:pb-24 text-white bg-ink
        before:content-[''] before:absolute before:-z-20 before:inset-0 before:bg-[linear-gradient(90deg,rgba(8,25,48,0.92)_0%,rgba(8,25,48,0.68)_44%,rgba(8,25,48,0.28)_100%),url('/images/hero2.jpg')] before:bg-cover before:bg-center
        after:content-[''] after:absolute after:-z-10 after:inset-0 after:pointer-events-none after:bg-[radial-gradient(circle_at_80%_30%,rgba(216,17,45,0.22),transparent_31%),linear-gradient(0deg,rgba(8,25,48,0.42),transparent_30%)]"
    >
      <div className="w-[min(1180px,calc(100%-48px))] mx-auto grid md:grid-cols-[minmax(0,1fr)_290px] md:items-end gap-8 md:gap-20">
        <Reveal className="max-w-[720px]">
          <div className="inline-flex gap-2.5 items-center mb-[26px] text-[#ffd8d6] text-[11px] font-bold tracking-[0.18em] before:content-[''] before:w-[30px] before:h-px before:bg-coral">
            {mg ? "FIDERANA · FINOANA · FIARAHAMONINA" : "LOUANGE · FOI · COMMUNAUTÉ"}
          </div>
          <h1 className="font-serif text-[clamp(3.6rem,14vw,9.4rem)] font-semibold tracking-[-0.03em] leading-[0.94] md:leading-[0.92] m-0">
            {mg ? "Fiderana" : "Chanter"}
            <br />
            <em className="not-italic text-[#ffb5b1]">
              {mg ? "ho an'":"pour "}
              </em>
            <br />
            {mg ? "Andriamanitra": "Dieu" }
          </h1>
          <p className="max-w-[480px] my-[30px] md:my-[34px] text-white/72 text-sm md:text-base leading-[1.7]">
            {mg
              ? "Sal 104 : 33 - Hihira hoan'i Jehovah aho, raha mbola velon'aina koa; Hankalaza an'ANDRIAMANITRA aho, raha mbola miaina. "
              : "Psaume 104:33 — Je chanterai à l’Éternel tant que je vivrai ; je célébrerai mon Dieu tant que j’existerai."}
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <Button href="/about" variant="primary" className="w-full sm:w-auto">
              {mg ? "Fantaro ny antoko mpihira" : "Découvrir notre louange"} <ArrowRight size={16} />
            </Button>
            <Button href="/events" variant="light" className="w-full sm:w-auto">
              {mg ? "Hijery ny fandaharam-potoana" : "Voir nos rendez-vous"}
            </Button>
          </div>
        </Reveal>

        <div className="self-end p-4 md:p-5 border border-white/[0.22] rounded-[18px] bg-white/10 backdrop-blur-md md:animate-float">
          <p className="m-0 mb-[14px] text-white/68 text-xs leading-[1.6]">
            {mg
              ? "Avy eto Antananarivo, ataonay ho fotoam-bavaka, fifampihainoana sy fiderana ny famerenan-kira tsirairay."
              : "Depuis Antananarivo, chaque répétition est un temps de prière, d'écoute et de louange."}
          </p>
          <strong className="block text-white font-serif text-[30px] font-semibold leading-none">
            {mg ? "120 feo" : "120 voix"}
          </strong>
            <small className="block mt-2 text-[#ffb5b1] text-[10px] tracking-[0.12em] uppercase">
            {mg ? "ho voninahitr'Andriamanitra" : "pour glorifier Dieu"}
          </small>
        </div>
      </div>

      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-2.5 text-white/55 text-[10px] tracking-[0.16em] uppercase after:content-[''] after:w-[50px] after:h-px after:bg-white/35">
        {mg ? "Midina mba hahafantatra" : "Défiler pour découvrir"}
      </div>
    </section>
  );
}

export default function Home() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  return (
    <Layout>
      <main>
        <Hero />
        <StatStrip />
        <section className="section relative isolate overflow-hidden py-[78px] md:py-[116px]">
          <img
            src="/images/Jesus/Salut%20.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-[50px] z-0 hidden w-[60vw] h-[55vw] max-w-[850px] max-h-[700px] object-contain object-right opacity-[0.6] md:block"
            loading="lazy"
          />
          <div className="relative z-[1] w-[min(1180px,calc(100%-48px))] min-[1800px]:w-[min(1450px,calc(100%-48px))] mx-auto grid lg:grid-cols-[0.92fr_1.08fr] min-[1800px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)_minmax(0,0.75fr)] items-center gap-[50px] lg:gap-[90px] min-[1800px]:translate-x-[96px]">
            <Reveal className="relative min-h-[410px] lg:min-h-[520px] after:content-[''] after:absolute after:-right-[18px] after:-bottom-[18px] after:w-[55%] after:h-[55%] after:border after:border-coral after:rounded-[0_0_30px_0] after:-z-10">
              <img
                src="/images/hero.jpg"
                alt="Chorale en concert"
                loading="lazy"
                className="w-[86%] h-[410px] lg:h-[520px] object-cover rounded-[3px_42px_3px_42px] saturate-[0.86]"
              />
              <div className="absolute right-0 bottom-12 grid place-items-center w-[130px] h-[130px] rounded-full text-white bg-coral text-center shadow-[0_15px_30px_rgba(216,17,45,0.23)]">
                <div>
                  <Sparkles size={20} className="mx-auto mb-1" />
                  <span className="font-serif text-[22px] leading-[0.9] block">
                    {mg ? "65 taona" : "65 ans"}
                    <br />
                    {mg ? "niderana" : "de louange"}
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal className="relative isolate">
              <img
                src="/images/Jesus/Salut%20.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-[-16px] bottom-0 z-0 w-[210px] h-[250px] object-contain object-right-bottom opacity-[0.16] md:hidden"
                loading="lazy"
              />
              <div className="relative z-[1]">
                <div className="eyebrow">{mg ? "Ny iraka ataonay" : "Notre ministère musical"}</div>
                <h2 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.9] tracking-[-0.035em] font-semibold mt-4">
                  {mg ? "Feo iray " : "Des voix "}
                  <em className="not-italic text-coral">{mg ? "ho an'Andriamanitra" : "pour Dieu"}</em>
                  {mg ? "." : "."}
                </h2>
                <div className="w-[68px] h-1 my-[30px] bg-gradient-to-r from-cobalt to-coral" />
                <p className="max-w-[500px] text-muted text-[15px] leading-[1.8]">
                  {mg
                    ? "Ezrahita dia antoko mpihira ara-pilazantsara manompo an'Andriamanitra amin'ny alalan'ny hira. Miaraka izahay hivavaka, hianatra ary hanambara ny fitiavan'i Kristy."
                    : "Ezrahita est une chorale évangélique qui met la musique au service de la foi. Nous nous retrouvons pour prier, apprendre, écouter et annoncer l’amour de Dieu par le chant."}
                </p>
                <p className="max-w-[500px] text-muted text-[15px] leading-[1.8] mt-4">
                  {mg
                    ? "Eto Antananarivo, samy manan-danja ny feo rehetra : iray fo izahay hanome voninahitra an'Andriamanitra sy hampahery ny Fiangonana."
                    : "À Antananarivo, chaque voix compte : ensemble, nous voulons glorifier Dieu et encourager son Église."}
                </p>
                <Link href="/about" className="text-link mt-6 inline-flex">
                  {mg ? "Ny Tantaranay" : "Notre histoire"} <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
            <div className="hidden min-[1500px]:block" aria-hidden="true" />
          </div>
        </section>

        <section className="py-[78px] md:py-[116px] bg-mist">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Feo ho amin'ny fiderana" : "Des voix pour louer"}
              title={
                <>
                  {mg ? "Samy misy ny toerany" : "Chaque timbre a"}
                  <br />
                  <span className="text-cobalt">{mg ? "ny feony tsirairay." : "sa place."}</span>
                </>
              }
              text={mg ? "Feo mizara efatra, Fofon'aina iray. Fantaro ireo feo mandrafitra ny antoko mpihiranay." : "Quatre pupitres, un même souffle et une même mission : louer Dieu."}
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {voices.map((voice) => {
                const localized = localizeVoice(locale, voice.id);
                return (
                <Link
                  href={`/members?voice=${voice.id}`}
                  key={voice.id}
                  className="group min-h-[270px] p-[25px] border border-line rounded-2xl bg-white transition-all duration-300 ease-out-smooth hover:-translate-y-1.5 hover:border-[#b8c8ef] hover:shadow-[0_16px_35px_rgba(11,31,58,0.08)] block"
                >
                  <VoiceIcon voice={voice} />
                  <h3 className="m-0 font-serif text-[29px] leading-none font-semibold">
                    {localized?.title ?? voice.title}
                  </h3>
                  <p className="min-h-[48px] my-[11px] text-muted text-[13px] leading-[1.6]">
                    {localized?.description ?? voice.description}
                  </p>
                  <span className="text-cobalt text-[11px] font-bold tracking-[0.1em] uppercase inline-flex items-center gap-1.5">
                    {voice.count} {mg ? "mpikambana" : "membres"} <ArrowRight size={13} />
                  </span>
                </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section py-[78px] md:py-[116px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Fianakaviana iray" : "Une famille dans la foi"}
              title={
                <>
                  {mg ? "Tarehy samihafa," : "Des visages,"}
                  <br />
                  <span className="text-coral">{mg ? "tantara samihafa." : "des histoires."}</span>
                </>
              }
              text={mg ? "Ny mpikambana tsirairay dia mampiditra ny fofon'ainy, ny fihainoany ary ny heriny amin'ny diantsika." : "Chaque membre met son talent, son écoute et son énergie au service de Dieu et de l’Église."}
              action={
                <Link href="/members" className="text-link">
                  {mg ? "Hijery ny mpikambana rehetra" : "Voir tous les membres"} <ArrowRight size={15} />
                </Link>
              }
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {members.slice(0, 6).map((member) => (
                <MemberCard member={member} key={member.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-[78px] md:py-[116px] bg-mist">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Ao amin'ny fandaharam-potoana" : "À l'agenda"}
              title={
                <>
                  {mg ? "Ireo" : "Les prochains"}
                  <br />
                  <span className="text-cobalt">{mg ? "fihaonana ho avy." : "rendez-vous."}</span>
                </>
              }
              text={mg ? "Fampisehoana, atrikasa ary fihaonana : velona koa ny mozika ivelan'ny Famerenan-kira." : "Concerts, ateliers et rencontres : la musique se vit aussi en dehors des répétitions."}
              action={
                <Link href="/events" className="text-link">
                  {mg ? "Ny fandaharam-potoana rehetra" : "Tout l'agenda"} <ArrowRight size={15} />
                </Link>
              }
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {events.slice(0, 3).map((event) => (
                <EventCard event={event} key={event.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="section py-[78px] md:py-[116px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Gazetin'ny antoko mpihira" : "Le journal du chœur"}
              title={
                <>
                  {mg ? "Ireo" : "Ce qui fait"}
                  <br />
                  <span className="text-coral">{mg ? "Mampitempo" : "vibrer"}</span> {mg ? "ny antoko mpihira." : "la chorale."}
                </>
              }
              text={mg ? "Ny vaovao momba ny fiarahamoninay, ao ambadiky ny tetikasay ary ny tantaran'ireo mpihira." : "Les nouvelles de notre communauté, les coulisses de nos projets et les portraits de celles et ceux qui chantent."}
              action={
                <Link href="/news" className="text-link">
                  {mg ? "Ny vaovao rehetra" : "Toutes les actualités"} <ArrowRight size={15} />
                </Link>
              }
            />
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
              <NewsCard article={news[0]} />
              <div className="grid gap-5">
                <NewsCard article={news[1]} small />
                <NewsCard article={news[2]} small />
              </div>
            </div>
          </div>
        </section>

        <section className="py-[78px] md:py-[116px] bg-mist">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Horonan-tsary" : "En vidéo"}
              title={
                <>
                  {mg ? "Ny feonay" : "Nos voix"}
                  <br />
                  <span className="text-cobalt">{mg ? "mihetsika." : "en mouvement."}</span>
                </>
              }
              text={mg ? "Hira, fampisehoana ary fahatsiarovana an-tsary zaraina amin'ny rehetra." : "Clips, concerts et moments de louange à revivre en vidéo."}
              action={
                <Link href="/videos" className="text-link">
                  {mg ? "Ny horonan-tsary rehetra" : "Toutes les vidéos"} <ArrowRight size={15} />
                </Link>
              }
            />
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
              {videos[0] && <VideoCard video={videos[0]} />}
              <div className="grid gap-5">
                {videos.slice(1, 3).map((video) => (
                  <VideoCard video={video} small key={video.id} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-[78px] md:py-[116px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Sary" : "En images"}
              title={
                <>
                  {mg ? "Antoko mpihira," : "Un chœur,"}
                  <br />
                  <span className="text-coral">{mg ? "sary tamin'ny fotoana." : "des instants."}</span>
                </>
              }
              action={
                <Link href="/gallery" className="text-link">
                  {mg ? "Hanokatra ny galeria" : "Ouvrir la galerie"} <ArrowRight size={15} />
                </Link>
              }
            />
            <div className="grid grid-cols-2 auto-rows-[170px] sm:auto-rows-[200px] lg:grid-cols-[1.35fr_0.8fr_0.8fr] lg:grid-rows-2 gap-3 lg:h-[432px]">
              {gallery.slice(0, 5).map((item, index) => (
                <Link
                  href="/gallery"
                  key={item.id}
                  className={`group relative overflow-hidden rounded-[3px_18px_3px_18px] bg-ink block after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(11,31,58,0.45),transparent_60%)] after:pointer-events-none ${
                    index === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-[550ms] ease-out-smooth group-hover:scale-[1.07] group-hover:brightness-[0.78]"
                  />
                  <figcaption className="absolute z-[1] bottom-3.5 left-4 text-white font-serif text-[19px]">
                    {item.caption}
                  </figcaption>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-[78px] md:py-[116px] text-white bg-ink before:content-[''] before:absolute before:right-[-10%] before:top-[-35%] before:w-[55%] before:h-[120%] before:border before:border-white/10 before:rounded-full before:-rotate-[20deg]">
          <div className="relative w-[min(1180px,calc(100%-48px))] mx-auto grid lg:grid-cols-[1.1fr_repeat(5,1fr)] gap-4">
            <div className="col-span-2 lg:col-span-1 mb-2">
              <div className="eyebrow">{mg ? "Ny soatoavinay" : "Nos fondations"}</div>
              <h2 className="max-w-[300px] mt-[18px] font-serif text-[clamp(2.6rem,5vw,5rem)] leading-[0.94] tracking-[-0.03em] font-semibold">
                {mg ? "Mihoatra ny antoko mpihira." : "Plus qu'une chorale."}
                <br />
                <span className="text-[#ffb5b1]">{mg ? "Fianakaviana ao amin’i Kristy." : "Une famille en Christ."}</span>
              </h2>
            </div>
            {(mg ? valuesMg : valuesFr).map(([Icon, title, text]) => (
              <div key={title} className="py-5 px-[18px] border-l border-white/[0.18]">
                <div className="grid place-items-center w-[37px] h-[37px] mb-14 rounded-full text-white bg-coral">
                  <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className="m-0 mb-2.5 font-serif text-2xl font-semibold">{title}</h3>
                <p className="m-0 text-white/65 text-[13px] leading-[1.65]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <Cta />
      </main>
    </Layout>
  );
}

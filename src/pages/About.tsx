import { ArrowRight, BookOpen, Music2 } from "lucide-react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Cta from "../components/Cta";
import Button from "../components/Button";
import { useI18n } from "../Langue";

const method = [
  ["01", "Prier", "Commencer chaque rencontre devant Dieu pour lui confier nos voix, nos cœurs et nos répétitions."],
  ["02", "Écouter", "Unie par la voix et la Solidarité , attentifs envers les frères et sœurs "],
  ["03", "Servir", "Mettre nos talents au service du culte à la FJKM Ambohimanandray Filadelfia et de l'édification de l'Église."],
  ["04", "Témoigner", "Annoncer la Bonne Nouvelle de Jésus-Christ par le chant, dans l'église comme auprès de tous."],
];

const methodMg = [
  ["01", "Mivavaka", "Manomboka ny fihaonana tsirairay eo anatrehan'Andriamanitra mba hanolorana ny feo sy ny fo."],
  ["02", "Mihaino", "Miray feo sy Miray hina, Mifampiaino ny Rahalahy sy ny Anabavy."],
  ["03", "Manompo", "Manolotra ny talenta ho Fanompoana sy Fiderana an'Andriamanitra ao amin'ny Fiangonana FJKM Ambohimandray Filadelfia."],
  ["04", "Mijoro ho vavolombelona", "Manambara ny Filazantsaran'i Jesoa Kristy amin'ny alalan'ny hira fiderana."],
];

export default function About() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Ny iraka ataonay" : "Notre mission"}
          title={
            <>
              {mg ? "Tantara feno" : "Une histoire comblée de"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "Fiderana sy Fitiavana." : "Louange et d'Amour."}</span>
            </>
          }
          text={
            mg
              ? "Hatramin'ny 1961, ao amin'ny Fiangonana FJKM Ambohimanandray Filadelfia, dia manandratra ny anaran'ny Kristy amin'ny alalan'ny hira ny Antoko Mpihira Ezrahita."
              : "Depuis 1961, au sein de l'eglise FJKM Ambohimanandray Filadelfia, la chorale Ezrahita met le chant et la musique au service du Christ."
          }
        />

        <section className="py-[78px] md:py-[116px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto grid lg:grid-cols-[0.92fr_1.08fr] items-center gap-[50px] lg:gap-[90px]">
            <div className="relative min-h-[410px] lg:min-h-[520px]">
              <img
                src="/images/hero.jpg"
                alt={mg ? "Antoko mpihira eo am-piderana" : "La chorale en plein concert"}
                className="w-[86%] h-[410px] lg:h-[520px] object-cover rounded-[3px_42px_3px_42px] saturate-[0.86]"
              />
              <div className="absolute right-0 bottom-12 grid place-items-center w-[130px] h-[130px] rounded-full text-white bg-coral text-center shadow-[0_15px_30px_rgba(216,17,45,0.23)]">
                <div>
                  <Music2 size={20} className="mx-auto mb-1" />
                  <span className="font-serif text-[22px] leading-[0.9] block">
                    1961
                    <br />
                    {mg ? "ny antson'ny fiderana" : "l'appel à louer"}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <div className="eyebrow">{mg ? "Ny antsonay" : "Notre vocation"}</div>
              <h2 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.94] tracking-[-0.03em] font-semibold mt-4">
                {mg ? "Feo efatra mitambatra ho iray no hidera " : "Quatres voix unie pour "}
                <em className="not-italic text-coral">{mg ? "an'Andriamanitra." : "glorifier Dieu."}</em>
              </h2>
              <div className="w-[68px] h-1 my-[30px] bg-gradient-to-r from-cobalt to-coral" />
              <p className="max-w-[500px] text-muted text-[15px] leading-[1.8]">
                {mg
                  ? "Teraka tao amin'ny Fiangonana FJKM Ambohimanandray Filadelfia, ny Antoko Mihira Ezrahita dia manambatra ireo Mpihira sy Mpitendry manana fo mavitrika hidera an'Andriamanitra sy hanambara ny fitiavany."
                  : "Née au cœur de la FJKM Ambohimanandray Filadelfia à Antananarivo, la Chorale Ezrahita rassemble des choristes et musiciens dont le cœur est entièrement voué à la louange de Dieu et au désir de proclamer Sa grâce"}
              </p>
              <p className="max-w-[500px] text-muted text-[15px] leading-[1.8] mt-4">
                {mg
                  ? "Amin'ny fotoam-pivavahana, ny fampisehoana ara-pilazantsara ary ny fiarahamonina, dia miezaka izahay mba ho fitaovana hampahery ny finoana sy hitondra fanantenana."
                  : "Lors des cultes, des veillées de prière et des concerts d'évangélisation, nous voulons être un instrument de louange qui fortifie l'Église et touche les cœurs."}
              </p>
              <Button href="/contact" variant="primary" className="mt-[30px]">
                {mg ? "Hanompo miaraka aminay" : "Servir avec nous"} <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </section>

        <section className="py-[56px] md:py-[72px] bg-ink text-white">
          <div className="w-[min(920px,calc(100%-48px))] mx-auto">
            <div className="border-l-2 border-coral pl-6 md:pl-8">
              <div className="inline-flex items-center gap-2 text-[#ffb5b1] text-[11px] font-bold uppercase tracking-[0.16em]">
                <BookOpen size={14} aria-hidden="true" />
                {mg ? "Kolosiana 3 : 16" : "Colossiens 3 : 16"}
              </div>
              <blockquote className="mt-4 font-serif text-[clamp(1.5rem,3vw,2.35rem)] leading-[1.25] font-medium text-white/95">
                {mg
                  ? "« Aoka ny tenin'i Kristy hitoetra betsaka ao aminareo amin'ny fahendrena rehetra, ka mifampianara sy mifananara amin'ny salamo sy ny fihirana ary ny tonon-kiram-panahy, dia mihira amin'ny fahasoavany ao am-ponareo ho an'Andriamanitra. »"
                  : "« Que la parole du Christ vie abondamment en vous; instruisez-vous et exhortez-vous les uns les autres en toute sagesse, par des psaumes, par des hymnes, par des cantiques spirituels, chantant à Dieu dans vos cœurs sous l’inspiration de Sa grâce. »"}
              </blockquote>
            </div>
          </div>
        </section>

        <section className="py-[78px] md:py-[116px] bg-mist">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Ny fombanay" : "Notre démarche spirituelle"}
              title={
                <>
                  {mg ? "Mivavaka," : "Prier,"}
                  <br />
                  <span className="text-coral">{mg ? "manompo, mijoro." : "servir, témoigner."}</span>
                </>
              }
              text={
                mg
                  ? "Ny fiderana marina dia manomboka amin'ny fo manetry tena sy feo voaomana tsara."
                  : "La vraie louange unit la sincérité du cœur devant Dieu et le sérieux du travail musical."
              }
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-ink">
              {(mg ? methodMg : method).map(([num, title, text]) => (
                <div key={num} className="p-5 border border-line rounded-2xl bg-white">
                  <div className="grid place-items-center w-11 h-11 mb-14 rounded-[13px] text-cobalt bg-[#eef3ff] font-serif text-xl">
                    {num}
                  </div>
                  <h3 className="m-0 mb-2.5 font-serif text-2xl font-semibold">{title}</h3>
                  <p className="m-0 text-muted text-[13px] leading-[1.65]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Cta />
      </main>
    </Layout>
  );
}

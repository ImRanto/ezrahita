import { ArrowRight, Music2 } from "lucide-react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Cta from "../components/Cta";
import Button from "../components/Button";
import { useI18n } from "../Langue";

const method = [
  ["01", "Écouter", "Avant de chercher sa note, apprendre à entendre celle de l'autre."],
  ["02", "Respirer", "Trouver le souffle commun qui donne à chaque phrase sa direction."],
  ["03", "Partager", "Faire circuler l'énergie, les connaissances et la joie de chanter."],
  ["04", "Rayonner", "Porter une musique généreuse au-delà des murs de la répétition."],
];

const methodMg = [
  ["01", "Mihaino", "Talohan'ny hitadiavana ny feony, mianatra mihaino ny feon'ny namany."],
  ["02", "Mifofo", "Mitadiava Fofon'aina iombonana manome lalana ny feon-kira tsirairay."],
  ["03", "Mizara", "Mandefa angovo, fahalalana ary fifaliana amin'ny fihirana."],
  ["04", "Mamiratra", "Mitondra mozika malala-tanana mihoatra ny rindrin'ny fanazaran-tena."],
];

export default function About() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Ny antoko mpihira" : "Notre chorale"}
          title={
            <>
              {mg ? "Tantaran'ny" : "Une histoire de"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "feo mifamatotra." : "voix liées."}</span>
            </>
          }
          text={mg ? "Hatramin'ny 2014, nataonay toerana fihaonana, fitadiavana hatsarana ary fifaliana ny mozika." : "Depuis 2014, nous faisons de la musique un espace de rencontre, d'exigence et de joie."}
        />

        <section className="py-[78px] md:py-[116px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto grid lg:grid-cols-[0.92fr_1.08fr] items-center gap-[50px] lg:gap-[90px]">
            <div className="relative min-h-[410px] lg:min-h-[520px]">
              <img
                src="/images/hero.jpg"
                alt="Chorale sur scène"
                className="w-[86%] h-[410px] lg:h-[520px] object-cover rounded-[3px_42px_3px_42px] saturate-[0.86]"
              />
              <div className="absolute right-0 bottom-12 grid place-items-center w-[130px] h-[130px] rounded-full text-white bg-coral text-center shadow-[0_15px_30px_rgba(216,17,45,0.23)]">
                <div>
                  <Music2 size={20} className="mx-auto mb-1" />
                  <span className="font-serif text-[22px] leading-[0.9] block">
                    2014
                    <br />
                    {mg ? "ny feo voalohany" : "la première note"}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <div className="eyebrow">{mg ? "Ny tantinay" : "Notre histoire"}</div>
              <h2 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.9] tracking-[-0.035em] font-semibold mt-4">
                {mg ? "Lasa matanjaka kokoa ny feo iray rehefa " : "Une voix devient plus forte quand elle est "}
                <em className="not-italic text-coral">{mg ? "zaraina." : "partagée."}</em>
              </h2>
              <div className="w-[68px] h-1 my-[30px] bg-gradient-to-r from-cobalt to-coral" />
              <p className="max-w-[500px] text-muted text-[15px] leading-[1.8]">
                {mg ? "Teraka tamin'ny faniriana tsotra i Ezrahita : manangona mpihira avy any Antananarivo amin'ny repertory misokatra, masiaka sy olombelona." : "Ezrahita est née d'une envie simple : réunir des chanteurs d'Antananarivo autour d'un répertoire ouvert, exigeant et profondément humain."}
              </p>
              <p className="max-w-[500px] text-muted text-[15px] leading-[1.8] mt-4">
                {mg ? "Nandritra ny taona, nitombo ny vondronay nefa tsy very ny fifanakaikezana. Mihira amin'ny efitrano fampisehoana, faritra, sekoly ary lanonana izahay — na aiza na aiza ahafahan'ny feo mampifandray." : "Au fil des années, notre groupe s'est agrandi sans perdre son intimité. Nous chantons dans des salles de concert, des lieux de quartier, des écoles et des cérémonies — partout où une voix peut créer un lien."}
              </p>
              <Button href="/contact" variant="primary" className="mt-[30px]">
                {mg ? "Mihira miaraka aminay" : "Chanter avec nous"} <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </section>

        <section className="py-[78px] md:py-[116px] bg-mist">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Ny fomba fiasanay" : "Notre manière de faire"}
              title={
                <>
                  {mg ? "Mianatra," : "Apprendre,"}
                  <br />
                  <span className="text-coral">{mg ? "mihaino, mampita." : "écouter, transmettre."}</span>
                </>
              }
              text={mg ? "Ny kalitaon'ny mozika no fitsipinay. Ny fahalemy fanahy no fomba fiasanay." : "La qualité musicale est notre exigence. La bienveillance est notre méthode."}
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

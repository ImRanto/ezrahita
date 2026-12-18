import { ArrowRight, CalendarDays, Heart, Music2, Users } from "lucide-react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { useI18n } from "../Langue";

const timeline = [
  {
    year: "1961",
    title: "Les premières voix pour Dieu",
    titleMg: "Ny feo voalohany ho an'Andriamanitra",
    text: "Au sein de la FJKM Ambohimanandray Filadelfia, des croyants s'unissent autour d'un même appel : louer Dieu et annoncer sa Parole par le chant.",
    textMg: "Tao amin'ny FJKM Ambohimanandray Filadelfia, niara-nitsangana ireo mpino nanolo-tena hidera an'Andriamanitra sy hanambara ny Teniny amin'ny hira.",
    image: "/images/hero1.jpg",
  },
  {
    year: "Au fil des années",
    title: "Une lignée de chantres fidèles",
    titleMg: "Taranaka mpidera mahatoky",
    text: "Des générations de choristes et de musiciens se transmettent les cantiques, la discipline de la louange et la fraternité en Christ.",
    textMg: "Mifandimby ny taranaky ny mpihira sy mpitendry, mampita ny hira fiderana, ny fahazotoana ary ny firahalahiana ao amin'i Kristy.",
    image: "/images/Album/Repetition/repetition-13.jpg",
  },
  {
    year: "2014",
    title: "Un nouvel élan dans le ministère",
    titleMg: "Fandrosoana vaovao amin'ny fanompoana",
    text: "Ezrahita renouvelle son engagement : unir excellence vocale, prière et accueil fraternel pour édifier l'Église et préparer les générations suivantes.",
    textMg: "Nohavaozin'i Ezrahita ny fanolorantenany : mampiaraka ny fahaizana mihira, ny vavaka ary ny fandraisana olona hampandroso ny Fiangonana.",
    image: "/images/about-chorale.jpg",
  },
  {
    year: "Aujourd'hui",
    title: "65 ans de grâce et de louange",
    titleMg: "65 taona nitahian'Andriamanitra",
    text: "Cultes, concerts d'évangélisation, répétitions et nouveaux chantres prolongent l'action de grâce : à Dieu seul soit la gloire.",
    textMg: "Ny fotoam-pivavahana, fampisehoana ara-pilazantsara ary tanora vaovao no manohy ny fiderana : ho an'Andriamanitra irery ny voninahitra.",
    image: "/images/hero2.jpg",
  },
];

export default function History() {
  const { locale } = useI18n();
  const mg = locale === "mg";

  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Ny tantaranay" : "Notre histoire"}
          title={
            <>
              {mg ? "Tantara iray," : "Une histoire,"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "feo maro." : "des voix."}</span>
            </>
          }
          text={
            mg
              ? "Hatramin'ny 1961, Ezrahita dia mampiray taranaka manodidina ny hira, ny finoana ary ny fifankatiavana."
              : "Depuis 1961, Ezrahita réunit les générations autour du chant, de la foi et de la joie d'être ensemble."
          }
          illustration="/images/Jesus/Histoire.png"
          illustrationAlt={mg ? "Sary maneho ny tantaran'i Ezrahita" : "Illustration de l'histoire d'Ezrahita"}
          illustrationBackground
        />

        <section className="relative py-[78px] md:py-[116px] overflow-hidden">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto grid lg:grid-cols-[0.9fr_1.1fr] items-center gap-[48px] lg:gap-[90px]">
            <div className="relative min-h-[420px] md:min-h-[510px]">
              <img
                src="/images/Album/Concert/concert-21.jpg"
                alt={mg ? "Antoko mpihira Ezrahita eny an-tsehatra" : "La chorale Ezrahita sur scène"}
                className="absolute left-0 top-0 w-[72%] h-[330px] md:h-[410px] object-cover rounded-[42px_3px_42px_3px] saturate-[0.82]"
              />
              <img
                src="/images/Album/Atelier/atelier-13.jpg"
                alt={mg ? "Mpihira mandritra ny Atrik'asa" : "Des choristes pendant un atelier"}
                className="absolute right-0 bottom-0 w-[48%] h-[220px] md:h-[270px] object-cover rounded-[3px_32px_3px_32px] border-[10px] border-white shadow-[0_18px_45px_rgba(2,49,103,0.16)] rotate-3"
              />
              <div className="absolute left-[8%] bottom-[42px] grid place-items-center w-[108px] h-[108px] rounded-full text-white bg-coral shadow-[0_15px_30px_rgba(216,17,45,0.23)]">
                <div className="text-center">
                  <Music2 size={19} className="mx-auto mb-1" />
                  <span className="font-serif text-[25px] leading-[0.85] block">65<br /><small className="text-[11px] font-sans">{mg ? "taona" : "ans"}</small></span>
                </div>
              </div>
            </div>

            <div>
              <div className="eyebrow">{mg ? "Ny lova" : "Un héritage vivant"}</div>
              <h2 className="font-serif text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.035em] font-semibold mt-4">
                {mg ? "Ny feo iray dia " : "Une voix devient "}
                <em className="not-italic text-coral">{mg ? "lova." : "une mémoire."}</em>
              </h2>
              <div className="w-[68px] h-1 my-[30px] bg-gradient-to-r from-cobalt to-coral" />
              <p className="max-w-[520px] text-muted text-[15px] leading-[1.85]">
                {mg
                  ? "Ny tantaran'i Ezrahita dia fijoroana vavolombelona ny amin'ny fahasoavan'Andriamanitra : hita ao amin'ny hira fiderana, ny vavaka iombonana ary ireo taranaka manolo-tena isan-kerinandro."
                  : "L'histoire d'Ezrahita témoigne d'abord de la fidélité de Dieu : elle vit dans les cantiques qui traversent les décennies, les prières partagées et les voix consacrées chaque semaine."}
              </p>
              <p className="max-w-[520px] mt-4 text-muted text-[15px] leading-[1.85]">
                {mg
                  ? "Ny taranaka tsirairay dia mitondra hafanam-po vaovao, nefa mitahiry ilay iraka iray ihany : manandratra ny anaran'i Jesoa Kristy."
                  : "Chaque génération apporte son zèle, tout en gardant la même vocation : élever le nom de Jésus-Christ et servir son Église."}
              </p>
              <div className="flex flex-wrap gap-3 mt-7">
                <span className="inline-flex items-center gap-2 py-2.5 px-3.5 rounded-full text-xs font-bold text-cobalt bg-[#eef3ff]"><Users size={14} /> {mg ? "Taranaka maro" : "Plusieurs générations"}</span>
                <span className="inline-flex items-center gap-2 py-2.5 px-3.5 rounded-full text-xs font-bold text-coral bg-coral-soft"><Heart size={14} /> {mg ? "Finoana iombonana" : "Une foi partagée"}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-[70px] md:py-[96px] bg-white">
          <div className="w-[min(980px,calc(100%-48px))] mx-auto">
            <div className="relative overflow-hidden grid md:grid-cols-[0.72fr_1.28fr] items-stretch rounded-[26px] bg-[#f5f7fb] border border-line shadow-[0_20px_55px_rgba(2,49,103,0.08)]">
              <div className="relative min-h-[250px] md:min-h-[320px] p-8 md:p-10 text-white bg-ink overflow-hidden">
                <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border border-white/15" />
                <div className="absolute -right-4 -bottom-24 w-48 h-48 rounded-full border border-coral/40" />
                <div className="relative z-[1] h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between text-white/55 text-[10px] font-bold uppercase tracking-[0.16em]">
                    <span>{mg ? "Tany niandohana" : "À l'origine"}</span>
                    <span>01</span>
                  </div>
                  <div>
                    <div className="grid place-items-center w-[72px] h-[72px] mb-5 rounded-full text-coral bg-white font-serif text-[38px] leading-none shadow-[0_10px_25px_rgba(0,0,0,0.18)]">N</div>
                    <p className="m-0 text-white/60 text-[11px] uppercase tracking-[0.16em]">{mg ? "Mpanorina" : "Fondateur"}</p>
                    <h3 className="m-0 mt-1 font-serif text-[clamp(2.3rem,5vw,3.8rem)] leading-none">Nestor</h3>
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-10 lg:p-12">
                <div className="eyebrow">{mg ? "Ilay anarana voalohany" : "Le premier nom"}</div>
                <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[0.92] tracking-[-0.03em] font-semibold">
                  {mg ? "Ny tantara dia manomboka amin'ny olona iray." : "Une histoire commence par une personne."}
                </h2>
                <div className="w-[54px] h-1 my-6 bg-coral" />
                <p className="max-w-[500px] m-0 text-muted text-[14px] leading-[1.8]">
                  {mg
                    ? "Ao amin'ity dikan-teny voalohany ity, Nestor no olona apetraka eo am-piandohan'ny tantaran'i Ezrahita : ilay anarana hitahirizana ny fahatsiarovana sy ny feo niforona tamin'ny 1961."
                    : "Dans cette première version, Nestor est placé au commencement de l'histoire d'Ezrahita : le nom à retenir parmi les voix qui ont fait naître la chorale en 1961."}
                </p>
                <div className="inline-flex items-center gap-2 mt-6 py-2.5 px-3.5 rounded-full text-xs font-bold text-cobalt bg-white border border-line shadow-sm">
                  <CalendarDays size={14} /> 1961 · {mg ? "Fiandohana" : "Fondation"}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-[78px] md:py-[116px] bg-mist">
          <div className="w-[min(980px,calc(100%-48px))] mx-auto">
            <SectionHeading
              eyebrow={mg ? "Dingana lehibe" : "Les grandes étapes"}
              title={<>{mg ? "Naoty iray," : "Une note après l'autre,"}<br /><span className="text-coral">{mg ? "tantara iray." : "une histoire se construit."}</span></>}
              text={mg ? "Ireo dingana mametraka ny dian'i Ezrahita hatramin'ny fiandohana ka hatramin'izao." : "Quelques repères qui racontent le chemin parcouru par Ezrahita, des débuts jusqu'à aujourd'hui."}
            />

            <div className="relative mt-14">
              <div className="absolute left-[19px] top-4 bottom-4 w-px bg-cobalt/20 md:left-1/2 md:-translate-x-1/2" />
              <div className="grid gap-10 md:gap-0">
                {timeline.map((item, index) => (
                  <article key={item.year} className={`relative grid md:grid-cols-2 md:gap-16 items-center ${index % 2 ? "md:text-right" : ""}`}>
                    <div className={`pl-14 md:pl-0 ${index % 2 ? "md:order-2" : ""}`}>
                      <div className={`inline-flex items-center gap-2 text-coral text-[11px] font-bold uppercase tracking-[0.16em] ${index % 2 ? "md:flex-row-reverse" : ""}`}>
                        <CalendarDays size={14} /> {item.year}
                      </div>
                      <h3 className="mt-3 font-serif text-[clamp(1.8rem,3vw,2.7rem)] leading-[0.95] font-semibold">{mg ? item.titleMg : item.title}</h3>
                      <p className="max-w-[420px] mt-3 text-muted text-[13px] leading-[1.75] md:ml-auto">{mg ? item.textMg : item.text}</p>
                    </div>
                    <div className={`relative mt-4 md:mt-0 pl-14 md:pl-0 ${index % 2 ? "md:order-1" : ""}`}>
                      <div className="absolute left-[11px] top-5 z-[1] w-[17px] h-[17px] rounded-full border-4 border-mist bg-coral md:left-1/2 md:-translate-x-1/2" />
                      <img src={item.image} alt="" className={`w-full h-[190px] md:h-[230px] object-cover shadow-[0_14px_32px_rgba(2,49,103,0.12)] ${index % 2 ? "rounded-[3px_30px_3px_30px]" : "rounded-[30px_3px_30px_3px]"} ${index === 1 ? "grayscale-[0.15]" : "saturate-[0.86]"}`} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-[78px] md:py-[105px] text-white bg-ink">
          <div className="w-[min(920px,calc(100%-48px))] mx-auto text-center">
            <div className="eyebrow justify-center text-[#ffb5b1]">{mg ? "Rahampitso" : "La suite"}</div>
            <h2 className="max-w-[700px] mx-auto mt-5 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] tracking-[-0.035em] font-semibold">
              {mg ? "Manohy manoratra tantaram-pinoana isika." : "Poursuivons ensemble cette œuvre de louange."}
            </h2>
            <p className="max-w-[520px] mx-auto mt-6 text-white/65 leading-[1.75]">
              {mg ? "Midira amin'ny fanompoana ary atolory ho an'Andriamanitra ny feonao." : "Rejoignez ce ministère et offrez votre voix pour annoncer la grâce de Dieu."}
            </p>
            <Button href="/contact" variant="coral" className="mt-8">
              {mg ? "Mifandraisa aminay" : "Nous rejoindre"} <ArrowRight size={15} />
            </Button>
          </div>
        </section>
      </main>
    </Layout>
  );
}

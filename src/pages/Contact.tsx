import { useState, type FormEvent } from "react";
import { Church, Clock3, MapPin, MessageCircle, Send } from "lucide-react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import FormField from "../components/FormField";
import Toast from "../components/Toast";
import { contactEmail, venue } from "../data";
import { useI18n } from "../Langue";

export default function Contact() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const [sent, setSent] = useState(false);

  const subjectLabels: Record<string, string> = mg
    ? {
        rejoindre: "Hiara hanompo sy Hidera",
        invitation: "Hanasa ny Antoko Mpihira Ezrahita hamonjy fotoam-bavaka",
        priere: "Fangataham-bavaka / fampaherezana",
        autre: "Hafatra hafa",
      }
    : {
        rejoindre: "Nous Rejoindre pour Glorifier et Louer notre DIEU",
        invitation: "Inviter Ezrahita à un culte",
        priere: "Demande de Priere / Encouragement",
        autre: "Autre message",
      };

  const contactItems = [
    {
      icon: MapPin,
      title: mg ? "Ny misy anay" : "Nous trouver",
      detail: `${venue.name}, ${venue.city}`,
      href: venue.mapUrl,
      titleAttr: mg ? "Hijery ao amin'ny Google Maps" : "Voir sur Google Maps",
    },
    {
      icon: Church,
      title: mg ? "Fotoam-pivavahana isak'Alahady " : "Cultes du dimanche",
      detail: mg ? "6h30 – 9h00 sy 10h00 – 12h00" : "6h30 – 9h00 et 10h00 – 12h00",
    },
    {
      icon: Clock3,
      title: mg ? "Famerenan-kira" : "Répétitions",
      detail: mg
        ? "Sabotsy 17h00 – 18h30 · Alahady 15h30 – 17h00"
        : "Samedi 17h00 – 18h30 · Dimanche 15h30 – 17h00",
    },
    {
      icon: MessageCircle,
      title: mg ? "Handefa hafatra" : "Nous écrire",
      detail: contactEmail,
      href: `mailto:${contactEmail}`,
    },
  ];

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subjectKey = String(data.get("subject") || "rejoindre");
    const message = String(data.get("message") || "").trim();
    const subjectText = subjectLabels[subjectKey] ?? subjectLabels.autre;

    const mailBody = [
      `${mg ? "Anarana Feno" : "Nom"} : ${name}`,
      `Email : ${email}`,
      "",
      message,
    ].join("\n");

    const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `[Ezrahita] ${subjectText}`
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoUrl;
    setSent(true);
    form.reset();
    window.setTimeout(() => setSent(false), 4500);
  };

  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Andao hifampiresaka" : "Parlons-nous"}
          title={
            <>
              {mg ? "Fanontaniana," : "Une question,"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "Vavaka, Hafatra." : "Une prière, Un mot."}</span>
            </>
          }
          text={
            mg
              ? "Te hanompo miaraka aminay, hanasa ny Antoko Mpihira Ezrahita amin'ny fotoam-pivavahana na hizara fangataham-bavaka ? Faly izahay Handray ny hafatrao"
              : "Rejoindre notre Chorale, inviter Ezrahita à un culte ou partager une intention de prière : nous serons heureux de recevoir votre message"
          }
          illustration="/images/Jesus/Invitation%20.png"
          illustrationAlt={mg ? "Miantso anao ny Tompo" : "Le Seigneur Vous Appelle"}
          illustrationBackground
          illustrationBackgroundClassName="lg:hidden"
        />
        <section className="relative isolate overflow-hidden py-[55px] md:py-[76px] pb-[85px] md:pb-[120px]">
          <img
            src="/images/Jesus/Invitation%20.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-[50px] z-0 hidden w-[60vw] h-[55vw] max-w-[850px] max-h-[700px] object-contain object-right opacity-[0.6] md:block"
            loading="lazy"
          />
          <div className="relative z-10 w-[min(1180px,calc(100%-48px))] mx-auto grid lg:grid-cols-[0.75fr_1.55fr] items-start gap-10 lg:gap-20">
            <div>
              <div className="eyebrow">{mg ? "Mifandraisa aminay" : "Nous contacter"}</div>
              <h2 className="mt-[18px] mb-[25px] font-serif text-[clamp(2.6rem,5vw,5.3rem)] leading-[0.93] tracking-[-0.03em] font-semibold">
                {mg ? "Misokatra " : "La porte est "} <span className="text-coral">{mg ? "ny varavarana." : "ouverte."}</span>
              </h2>
              <p className="max-w-[370px] text-muted text-[14px] leading-[1.75]">
                {mg
                  ? "Ny fiderana no mampihombona antsika eo anatrehan'Andriamanitra sy amin'ny firahalahiana. Mamelà hafatra aminay, ho Valinay amim-pitiavana Izany."
                  : "La louange nous rassemble devant Dieu et dans la Fratérnité. Écrivez-nous, nous vous répondrons avec joie."}
              </p>
              <div className="grid gap-[19px] mt-[35px]">
                {contactItems.map(({ icon: Icon, title, detail, href, titleAttr }) => (
                  <div key={title} className="flex gap-[13px] items-start">
                    <div className="grid place-items-center w-[35px] h-[35px] rounded-[10px] text-cobalt bg-[#eef3ff] shrink-0">
                      <Icon size={16} />
                    </div>
                    <div>
                      <strong className="block mb-1 text-[13px]">{title}</strong>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noreferrer" : undefined}
                          title={titleAttr}
                          className="text-muted text-[13px] underline decoration-line underline-offset-[3px] transition-colors hover:text-cobalt hover:decoration-cobalt break-all"
                        >
                          {detail}
                        </a>
                      ) : (
                        <span className="text-muted text-[13px] leading-[1.5] block">{detail}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative isolate">
              <form
                onSubmit={submit}
                className="relative z-10 w-full lg:w-[68%] p-[22px] sm:p-[33px] border border-line rounded-[22px] bg-white/95 backdrop-blur-sm shadow-[0_17px_50px_rgba(11,31,58,0.07)]"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField label={mg ? "Anarana" : "Nom"} id="name" required placeholder={mg ? "Ny anaranao" : "Votre nom"} />
                  <FormField label="Email" id="email" type="email" required placeholder="vous@exemple.com" />
                </div>
                <FormField label={mg ? "Lohahevitra" : "Sujet"} id="subject" as="select" defaultValue="rejoindre">
                  <option value="rejoindre">{subjectLabels.rejoindre}</option>
                  <option value="invitation">{subjectLabels.invitation}</option>
                  <option value="priere">{subjectLabels.priere}</option>
                  <option value="autre">{subjectLabels.autre}</option>
                </FormField>
                <FormField
                  label={mg ? "Hafatra" : "Message"}
                  id="message"
                  as="textarea"
                  required
                  placeholder={mg ? "Soraty eto ny hafatrao..." : "Écrivez votre message ici..."}
                />
                <Button type="submit" variant="primary">
                  {mg ? "Handefa hafatra" : "Envoyer le message"} <Send size={15} />
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      {sent && <Toast>{mg ? "Hisokatra ny mailaka handefasana ny hafatrao." : "Ouverture de votre messagerie pour envoyer le message."}</Toast>}
    </Layout>
  );
}

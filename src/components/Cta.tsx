import { ArrowRight } from "lucide-react";
import Button from "./Button";
import { useI18n } from "../Langue";

export default function Cta() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  return (
    <section className="relative overflow-hidden py-[70px] md:py-[98px] text-white bg-cobalt">
      <div className="absolute -right-[30px] -bottom-[180px] w-[480px] h-[480px] border border-white/[0.16] rounded-full" />
      <div className="relative z-[1] w-[min(1180px,calc(100%-48px))] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-10">
        <div>
          <div className="eyebrow text-[#ffb5b1]">{mg ? "Avia hiara-midera" : "Rejoindre la louange"}</div>
          <h2 className="max-w-[680px] mt-3.5 font-serif text-[clamp(3rem,6vw,6rem)] font-semibold leading-[0.93] tracking-[-0.03em]">
            {mg ? "Te hidera an'Andriamanitra miaraka aminay ve ianao ?" : "Envie de louer Dieu avec nous ?"}
          </h2>
          <p className="max-w-[460px] mt-5 text-white/75 text-sm leading-[1.65]">
            {mg
              ? "Araho ny fanompoanay, ny fotoam-pivavahana ary avia mizara ny fifaliana ao amin'i Kristy."
              : "Découvrez nos cultes, nos rendez-vous et venez partager la joie de chanter l'Évangile ensemble."}
          </p>
        </div>
        <div className="flex flex-wrap justify-start lg:justify-end gap-2.5">
          <Button href="/events" variant="light">
            {mg ? "Hijery ny zava-nitranga" : "Voir nos rendez-vous"} <ArrowRight size={15} />
          </Button>
          <Button href="/contact" variant="outline">
            {mg ? "Mifandraisa aminay" : "Nous contacter"}
          </Button>
        </div>
      </div>
    </section>
  );
}

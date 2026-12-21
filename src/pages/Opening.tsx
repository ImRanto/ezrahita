import { ArrowRight } from "lucide-react";
import Button from "../components/Button";
import { useI18n } from "../Langue";

export default function Opening() {
  const { locale, setLocale } = useI18n();
  const mg = locale === "mg";

  return (
    <main className="relative min-h-screen grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#eef3ff_0%,#ffffff_55%,#f7f9fc_100%)] px-6 py-12 text-center">
      <div className="absolute right-5 top-5 flex rounded-full border border-line bg-white/80 p-1 shadow-sm" aria-label="Langue">
        <button
          type="button"
          aria-pressed={!mg}
          onClick={() => setLocale("fr")}
          className={`rounded-full px-3 py-1.5 text-[10px] font-bold transition ${!mg ? "bg-coral text-white" : "text-ink opacity-65 hover:opacity-100"}`}
        >
          FR
        </button>
        <button
          type="button"
          aria-pressed={mg}
          onClick={() => setLocale("mg")}
          className={`rounded-full px-3 py-1.5 text-[10px] font-bold transition ${mg ? "bg-coral text-white" : "text-ink opacity-65 hover:opacity-100"}`}
        >
          MG
        </button>
      </div>
      <div className="flex max-w-[760px] flex-col items-center">
        <img
          src="/ame-logo.png"
          alt="Logo Ezrahita"
          className="w-[clamp(220px,42vw,360px)] rounded-lg object-contain"
        />
        <blockquote className="mt-8 max-w-[820px] font-serif text-[clamp(1.7rem,5vw,3.2rem)] leading-[1.12] text-ink">
          {mg ? (
            <>
              « Hihira ho an’i Jehovah aho, raha mbola velon’aina koa ;
              <br className="hidden sm:block" />
              hankalaza an’ANDRIAMANITRA aho, raha mbola miaina. »
            </>
          ) : (
            <>
              « Je chanterai à l’Éternel tant que je vivrai ;
              <br className="hidden sm:block" />
              je célébrerai mon Dieu tant que j’existerai. »
            </>
          )}
        </blockquote>
        <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.18em] text-coral">
          {mg ? "Salamo 104:33" : "Psaume 104:33"}
        </p>
        <Button href="/home" variant="primary" className="mt-9">
          {mg ? "Hitsidika ny tranonkala" : "Entrer sur le site"} 
        </Button>
      </div>
    </main>
  );
}

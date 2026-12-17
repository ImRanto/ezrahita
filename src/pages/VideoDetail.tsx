import { useRoute } from "wouter";
import { ArrowRight, BookOpen } from "lucide-react";
import Layout from "../components/Layout";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import NotFound from "./NotFound";
import { getVideo } from "../data";
import { localizeVideo, useI18n } from "../Langue";

export default function VideoDetail() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const [, params] = useRoute<{ id: string }>("/videos/:id");
  const video = getVideo(params ? params.id : "");

  if (!video) return <NotFound />;

  return (
    <Layout>
      <main className="pt-[150px] pb-[90px] md:pt-[160px] md:pb-[110px]">
        <div className="w-[min(1000px,calc(100%-48px))] mx-auto">
          <BackLink href="/videos">{mg ? "Hiverina amin'ny horonan-tsary" : "Retour aux vidéos"}</BackLink>
          <div className="overflow-hidden rounded-[4px_40px_4px_40px] bg-ink">
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${video.videoId}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <article className="max-w-[780px] mx-auto mt-[50px]">
            <div className="eyebrow">
              {mg ? localizeVideo(locale, video).category : video.category} · {video.date}
            </div>
            <h1 className="mt-3.5 mb-5 font-serif text-[clamp(3.3rem,6vw,6.5rem)] leading-[0.92] tracking-[-0.03em] font-semibold">
              {video.title}
            </h1>
            <p className="text-muted text-[17px] leading-[1.8]">{mg ? localizeVideo(locale, video).description : video.description}</p>

            <div className="mt-8 p-6 rounded-2xl bg-mist border border-line">
              <div className="inline-flex items-center gap-2 text-coral text-[11px] font-bold uppercase tracking-[0.15em]">
                <BookOpen size={14} aria-hidden="true" />
                {mg ? "Tenin'Andriamanitra · Salamo 104 : 33" : "Parole du cantique · Psaume 104 : 33"}
              </div>
              <blockquote className="mt-3 font-serif text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.3] text-ink font-medium">
                {mg
                  ? "« Hihira ho an'i Jehovah aho, raha mbola velona koa ; hankalaza an'Andriamanitro aho, raha mbola miaina. »"
                  : "« Je chanterai à l’Éternel tant que je vivrai ; je célébrerai mon Dieu tant que j’existerai. »"}
              </blockquote>
              <p className="mt-3 text-muted text-[13px] leading-[1.65]">
                {mg
                  ? "Hira fiderana atolotra ho voninahitr'Andriamanitra sy ho fampaherezana ny Fiangonana."
                  : "Que ce chant fortifie votre foi et élève vos cœurs dans la louange."}
              </p>
            </div>

            <Button href="/contact" variant="primary" className="mt-[30px]">
              {mg ? "Hizara fangataham-bavaka na hanasa anay" : "Partager une prière ou nous inviter"} <ArrowRight size={15} />
            </Button>
          </article>
        </div>
      </main>
    </Layout>
  );
}

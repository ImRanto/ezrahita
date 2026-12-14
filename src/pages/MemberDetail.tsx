import { useRoute } from "wouter";
import Layout from "../components/Layout";
import BackLink from "../components/BackLink";
import NotFound from "./NotFound";
import { getMember, memberRoleLabel } from "../data";
import { localizeMember, useI18n } from "../Langue";

export default function MemberDetail() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const [, params] = useRoute<{ id: string }>("/members/:id");
  const member = getMember(params ? params.id : "");
  if (!member) return <NotFound />;

  const restOfName = member.name.split(" ").slice(1).join(" ");
  const isMusician = member.category === "Musicien";
  const hasFacts = Boolean(member.joined || member.voice || member.instrument);
  const localized = mg ? localizeMember(locale, member) : member;

  return (
    <Layout>
      <main className="pt-[150px] pb-[90px] md:pt-[160px] md:pb-[110px]">
        <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
          <BackLink href="/members">{mg ? "Hiverina amin'ny mpikambana" : "Retour aux membres"}</BackLink>
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] items-center gap-[45px] lg:gap-[90px]">
            <div className="h-[430px] lg:h-[600px] overflow-hidden rounded-[4px_50px_4px_50px]">
              <img
                src={member.image}
                alt={`${mg ? "Sarin'i" : "Portrait de"} ${member.name}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="eyebrow">
                {isMusician ? (mg ? "Mpitendry ao amin'ny antoko" : "Musicien de la chorale") : (mg ? "Mpikambana ao amin'ny antoko" : "Membre de la chorale")}
              </div>
              <h1 className="mt-[14px] mb-2 font-serif text-[clamp(4rem,8vw,8rem)] leading-[0.78] tracking-[-0.06em] font-semibold">
                {member.firstName}
                {restOfName ? (
                  <>
                    <br />
                    <span className="text-coral">{restOfName}</span>
                  </>
                ) : null}
              </h1>
              <div className="text-coral text-sm font-bold">{mg ? localizeMember(locale, member).role : memberRoleLabel(member)}</div>
              <p className="max-w-[440px] my-7 text-muted leading-[1.8]">{localized.bio}</p>
              {hasFacts && (
                <div className="flex gap-7 pt-[22px] border-t border-line">
                  {member.joined && (
                    <div>
                      <strong className="block text-ink font-serif text-[28px]">{member.joined}</strong>
                      <span className="text-muted text-[10px] uppercase tracking-[0.1em]">
                        {isMusician ? (mg ? "Hatramin'ny" : "Depuis") : (mg ? "Taona niditra" : "Année d'entrée")}
                      </span>
                    </div>
                  )}
                  {member.voice && (
                    <div>
                      <strong className="block text-ink font-serif text-[28px]">{mg ? ({ "1er": "Feo voalohany", "2e": "Feo faharoa", "3e": "Feo fahatelo", Basse: "Beso" } as Record<string,string>)[member.voice] ?? member.voice : member.voice}</strong>
                      <span className="text-muted text-[10px] uppercase tracking-[0.1em]">{mg ? "Feo" : "Voix"}</span>
                    </div>
                  )}
                  {member.instrument && (
                    <div>
                      <strong className="block text-ink font-serif text-[28px]">{mg ? localizeMember(locale, member).instrument : member.instrument}</strong>
                      <span className="text-muted text-[10px] uppercase tracking-[0.1em]">{mg ? "Zavatra" : "Instrument"}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

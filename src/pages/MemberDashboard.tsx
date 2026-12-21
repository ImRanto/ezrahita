import { ArrowRight } from "lucide-react";
import AuthShell from "../components/AuthShell";
import Button from "../components/Button";
import { useI18n } from "../Langue";

export default function MemberDashboard() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  return (
    <AuthShell>
      <div>
        <div className="eyebrow">{mg ? "Toerana ho an'ny mpikambana" : "Espace membre"}</div>
        <h1 className="font-serif text-[clamp(3.3rem,8vw,7rem)]">
          {mg ? "Manao ahoana," : "Bonjour,"}
          <br />
          <span className="text-cobalt">{mg ? "ry mpihira." : "choriste."}</span>
        </h1>
        <p className="text-muted">{mg ? "Vonona ho an'ny dingana manaraka ny toeranao ho mpikambana." : "Votre espace membre est prêt pour la prochaine étape."}</p>
        <Button href="/home" variant="primary" className="mt-4">
          {mg ? "Hiverina amin'ny tranonkala" : "Retour au site public"} <ArrowRight size={15} />
        </Button>
      </div>
    </AuthShell>
  );
}

import { ArrowRight } from "lucide-react";
import Layout from "../components/Layout";
import Button from "../components/Button";
import { useI18n } from "../Langue";

export default function NotFound() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  return (
    <Layout>
      <main className="min-h-[75vh] grid place-items-center text-center py-[150px] px-6">
        <div>
          <div className="eyebrow justify-center">{mg ? "Tsy hita ny pejy" : "Partition introuvable"}</div>
          <h1 className="m-0 font-serif text-[7rem] leading-[0.8]">404</h1>
          <p className="text-muted">{mg ? "Tsy mbola nahita ny feony ity pejy ity." : "Cette page n'a pas encore trouvé sa note."}</p>
          <Button href="/home" variant="primary" className="mt-6">
            {mg ? "Hiverina any amin'ny fandraisana" : "Retour à l'accueil"} <ArrowRight size={15} />
          </Button>
        </div>
      </main>
    </Layout>
  );
}

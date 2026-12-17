import { Link } from "wouter";
import { Youtube } from "lucide-react";
import Brand from "./Brand";
import FooterViewCount from "./FooterViewCount";
import { contactEmail, venue } from "../data";
import { useI18n } from "../Langue";
const whatsappNumber = "261341234567";
const whatsappDisplay = "+261 34 12 345 67";
const whatsappMessage = "Manao ahoana Ezrahita, ...";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

function WhatsAppIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zM20.52 3.45A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.34-1.66a11.88 11.88 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.42-8.45z" />
    </svg>
  );
}

const socialLinks = [
  { label: "YouTube", icon: Youtube, href: "http://www.youtube.com/@ezrahita" },
  { label: "WhatsApp", icon: WhatsAppIcon, href: whatsappUrl },
];

function FooterColumn({ title, children }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-[17px] text-white text-xs font-bold uppercase tracking-[0.14em]">
        {title}
      </h3>
      <div className="grid gap-[11px]">{children}</div>
    </div>
  );
}

export default function Footer() {
  const { locale, t } = useI18n();
  const footerNavItems = locale === "fr"
    ? [
        ["Accueil", "/"],
        ["Notre chorale", "/about"],
        ["Histoire", "/history"],
        ["Membres", "/members"],
        ["Événements", "/events"],
        ["Actualités", "/news"],
        ["Vidéos", "/videos"],
        ["Galerie", "/gallery"],
        ["Espace membre", "/login"],
      ]
    : [
        ["Fandraisana", "/"],
        ["Ny antoko mpihira", "/about"],
        ["Tantara", "/history"],
        ["Mpikambana", "/members"],
        ["Zava-nitranga", "/events"],
        ["Vaovao", "/news"],
        ["Horonan-tsary", "/videos"],
        ["Galeria", "/gallery"],
        ["Toerana mpikambana", "/login"],
      ];
  return (
    <footer className="py-[70px] pb-[26px] text-white bg-[#07182d]">
      <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr] gap-x-[22px] gap-y-[30px] lg:gap-[40px] pb-[62px]">
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <Brand />
            <p className="max-w-[220px] mt-5 text-white/55 font-serif text-[25px] leading-[0.9]">
              {locale === "mg" ? (
                <>Feo iray <br />Fianakaviana iray <br />Fiderana an'Andriamanitra</>
              ) : (
                <>Une voix<br />Une communauté<br />Une louange</>
              )}
            </p>
          </div>

          <FooterColumn title={t("footer.navigation")}>
            {footerNavItems.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-white/65 text-[13px] transition-colors hover:text-white"
              >
                {label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title={t("footer.contact")}>
            <a
              href={venue.mapUrl}
              target="_blank"
              rel="noreferrer"
              title={locale === "mg" ? "Hijery ao amin'ny Google Maps" : "Voir sur Google Maps"}
              className="group inline-flex items-start gap-1.5 text-white/65 text-[13px] transition-colors hover:text-white"
            >
              <span className="break-words underline decoration-white/25 underline-offset-[3px] transition-colors group-hover:decoration-white/70">
                FJKM Ambohimanandray Filadelfia
              </span>
            </a>
            <span className="break-words text-white/65 text-[13px]">Antananarivo, Madagascar</span>
            <a
              href={`mailto:${contactEmail}`}
              className="break-all text-white/65 text-[13px] transition-colors hover:text-white"
            >
              {contactEmail}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              title={locale === "mg" ? "Hanoratra amin'ny WhatsApp" : "Écrire sur WhatsApp"}
              className="text-white/65 text-[13px] transition-colors hover:text-white"
            >
              {whatsappDisplay}
            </a>
          </FooterColumn>

          <FooterColumn title={t("footer.follow")}>
            <a href="https://www.facebook.com/AntokoMpihiraEzrahita" target="_blank" rel="noreferrer" className="text-white/65 text-[13px] transition-colors hover:text-white" >
              Facebook
            </a>
            <a
              href="http://www.youtube.com/@ezrahita"
              target="_blank"
              rel="noreferrer"
              className="text-white/65 text-[13px] transition-colors hover:text-white"
            >
              YouTube
            </a>
            <div className="flex gap-[9px] mt-1" id="social">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid place-items-center w-[30px] h-[30px] border border-white/20 rounded-full text-white transition-colors hover:border-coral hover:bg-coral"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </FooterColumn>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[15px] pt-6 border-t border-white/[0.11] text-white/55 text-xs">
          <span>© 2026 Ezrahita. {t("footer.rights")}</span>
          <FooterViewCount />
          <span>{locale === "mg" ? "Mihira ho an'Andriamanitra, manompo ny Fiangonana, mitia ny namana." : "Chanter pour Dieu, servir l’Église, aimer notre prochain."}</span>
        </div>
      </div>
    </footer>
  );
}

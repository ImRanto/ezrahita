import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import { localizeAlbum, useI18n } from "../Langue";

export default function Lightbox({ item, index, total, onClose, onMove, liked, onToggleLike }) {
  if (!item) return null;
  const { locale } = useI18n();
  const caption = localizeAlbum(locale, item.caption);

  return (
    <div
      role="dialog"
      aria-label={locale === "mg" ? "Galeria sary" : "Galerie photo"}
      onClick={onClose}
      className="fixed z-[80] inset-0 grid place-items-center p-[30px] bg-[rgba(5,15,29,0.92)] backdrop-blur-md"
    >
      <button
        onClick={onClose}
        aria-label={locale === "mg" ? "Hanidy" : "Fermer"}
        className="absolute top-[25px] right-[25px] grid place-items-center w-11 h-11 border border-white/35 rounded-full text-white bg-white/10"
      >
        <X size={20} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onMove(-1);
        }}
        aria-label={locale === "mg" ? "Sary teo aloha" : "Photo précédente"}
        className="absolute left-[10px] sm:left-[25px] grid place-items-center w-11 h-11 border border-white/35 rounded-full text-white bg-white/10"
      >
        <ChevronLeft size={22} />
      </button>
      <img
        src={item.image}
        alt={caption}
        onClick={(e) => e.stopPropagation()}
        className="max-w-[min(100%,1100px)] max-h-[82vh] object-contain rounded"
      />
      <button
        onClick={(e) => {
          e.stopPropagation();
          onMove(1);
        }}
        aria-label={locale === "mg" ? "Sary manaraka" : "Photo suivante"}
        className="absolute right-[10px] sm:right-[25px] grid place-items-center w-11 h-11 border border-white/35 rounded-full text-white bg-white/10"
      >
        <ChevronRight size={22} />
      </button>
      <div className="absolute bottom-6 flex items-center gap-4 max-w-[calc(100%-100px)] text-white/75 text-xs">
        <span className="truncate">{item.caption} · {index + 1} / {total}</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike();
          }}
          aria-label={liked ? (locale === "mg" ? "Esory ny tiako" : "Retirer le j'aime") : (locale === "mg" ? "Tiako ity sary ity" : "Aimer cette photo")}
          aria-pressed={liked}
          className="inline-flex shrink-0 items-center gap-1.5 min-h-9 px-3 rounded-full border border-white/30 bg-white/10 text-white hover:bg-white/20"
        >
          <Heart size={16} className={liked ? "fill-[#ff8b88] text-[#ff8b88]" : ""} />
          {liked ? 1 : 0}
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Heart } from "lucide-react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FilterPills from "../components/FilterPills";
import Lightbox from "../components/Lightbox";
import Button from "../components/Button";
import { albums, gallery } from "../data";
import { localizeAlbum, useI18n } from "../Langue";

const ALL_ALBUMS = "Tous les albums";
const PHOTOS_PER_PAGE = 18;
const LIKED_PHOTOS_KEY = "ezrahita-liked-photos";

export default function Gallery() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const [lightbox, setLightbox] = useState(null);
  const [album, setAlbum] = useState(ALL_ALBUMS);
  const [visibleCount, setVisibleCount] = useState(PHOTOS_PER_PAGE);
  const [likedPhotos, setLikedPhotos] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(LIKED_PHOTOS_KEY) || "[]"));
    } catch {
      return new Set();
    }
  });
  const allAlbums = mg ? "Ny galeria rehetra" : "Tous les albums";
  const filtered = album === ALL_ALBUMS || album === allAlbums ? gallery : gallery.filter((item) => item.album === album);
  const visibleItems = filtered.slice(0, visibleCount);
  const totalLikes = gallery.filter((item) => likedPhotos.has(item.id)).length;
  const current = lightbox === null ? null : filtered[lightbox];

  const move = (direction) => {
    if (lightbox === null) return;
    setLightbox((lightbox + direction + filtered.length) % filtered.length);
  };

  const toggleLike = (photoId) => {
    const nextLikedPhotos = new Set(likedPhotos);
    if (nextLikedPhotos.has(photoId)) {
      nextLikedPhotos.delete(photoId);
    } else {
      nextLikedPhotos.add(photoId);
    }
    setLikedPhotos(nextLikedPhotos);
    try {
      localStorage.setItem(LIKED_PHOTOS_KEY, JSON.stringify([...nextLikedPhotos]));
    } catch {
      // The like still works for this visit when storage is unavailable.
    }
  };

  return (
    <Layout>
      <main>
        <PageHero
          eyebrow={mg ? "Sary" : "En images"}
          title={
            <>
              {mg ? "Ireo fotoana" : "Les moments"}
              <br />
              <span className="text-[#ffb5b1]">{mg ? "eo anelanelan'ny naoty." : "entre les notes."}</span>
            </>
          }
          text={mg ? "Tantaran'ny Famerenan-kira, fampisehoana ary fiainana manodidina ny mozika." : "Un aperçu des répétitions, des concerts et de la vie qui s'invente autour de la musique."}
          illustration="/images/Jesus/Gallery.png"
          illustrationAlt={mg ? "Sary maneho ny galeria" : "Illustration de la galerie"}
          illustrationBackground
        />
        <section className="py-[55px] md:py-[76px] pb-[85px] md:pb-[120px]">
          <div className="w-[min(1180px,calc(100%-48px))] mx-auto">
            <FilterPills
              options={[allAlbums, ...albums.map((item) => mg ? localizeAlbum(locale, item.title) : item.title)]}
              active={mg ? (album === ALL_ALBUMS ? allAlbums : localizeAlbum(locale, album)) : album}
              onChange={(nextAlbum) => {
                const original = mg ? (nextAlbum === allAlbums ? ALL_ALBUMS : (nextAlbum === "Atrik'asa" ? "Atelier" : nextAlbum === "Fampisehoana" ? "Concert" : nextAlbum === "Hetsika" ? "Evenement" : nextAlbum === "Famerenan-kira" ? "Repetition" : nextAlbum)) : nextAlbum;
                setAlbum(original);
                setVisibleCount(PHOTOS_PER_PAGE);
                setLightbox(null);
              }}
            />

            <div className="flex justify-end mb-4 text-xs font-semibold text-ink/60" aria-live="polite">
              {totalLikes} {mg ? "tia" : "like"}{!mg && totalLikes === 1 ? "" : !mg ? "s" : ""} {mg ? "amin'ity fitaovana ity" : "sur cet appareil"}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {visibleItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group relative h-[240px] sm:h-[260px] lg:h-[280px] overflow-hidden rounded-[3px_16px_3px_16px]"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(index)}
                    aria-label={`${mg ? "Hanokatra" : "Ouvrir"} ${mg ? localizeAlbum(locale, item.caption) : item.caption}`}
                    className="absolute inset-0 w-full h-full cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={mg ? localizeAlbum(locale, item.caption) : item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-all duration-300 ease-out-smooth group-hover:scale-[1.06] group-hover:brightness-[0.7]"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleLike(item.id)}
                    aria-label={likedPhotos.has(item.id) ? (mg ? "Esory ny tiako" : "Retirer le j'aime") : (mg ? "Tiako ity sary ity" : "Aimer cette photo")}
                    aria-pressed={likedPhotos.has(item.id)}
                    className="absolute z-10 right-3 bottom-3 inline-flex items-center gap-1.5 min-w-12 h-9 px-2.5 rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
                  >
                    <Heart size={16} className={likedPhotos.has(item.id) ? "fill-[#ff8b88] text-[#ff8b88]" : ""} />
                    <span className="text-xs font-semibold">{likedPhotos.has(item.id) ? 1 : 0}</span>
                  </button>
                </div>
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="flex justify-center mt-10">
                <Button type="button" variant="ghost" onClick={() => setVisibleCount((count) => count + PHOTOS_PER_PAGE)}>
                  {mg ? "Hampiseho ny sary manaraka" : "Afficher la suite des photos"}
                </Button>
              </div>
            )}
          </div>
        </section>

        {current && (
          <Lightbox
            item={current}
            index={lightbox}
            total={filtered.length}
            onClose={() => setLightbox(null)}
            onMove={move}
            liked={likedPhotos.has(current.id)}
            onToggleLike={() => toggleLike(current.id)}
          />
        )}
      </main>
    </Layout>
  );
}

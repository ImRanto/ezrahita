import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type Locale = "fr" | "mg";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
};

const translations: Record<Locale, Record<string, string>> = {
  fr: {
    "nav.home": "Accueil",
    "nav.choir": "Le chœur",
    "nav.about": "Notre chorale",
    "nav.aboutDesc": "Notre histoire et notre mission",
    "nav.members": "Membres",
    "nav.membersDesc": "Choristes et musiciens du groupe",
    "nav.join": "Nous rejoindre",
    "nav.events": "Événements",
    "nav.news": "Actualités",
    "nav.media": "Médias",
    "nav.videos": "Vidéos",
    "nav.videosDesc": "Clips et concerts en vidéo",
    "nav.gallery": "Galerie",
    "nav.galleryDesc": "Les moments en photos",
    "nav.contact": "Contactez-nous",
    "nav.open": "Ouvrir le menu",
    "nav.close": "Fermer le menu",
    "nav.main": "Navigation principale",
    "nav.mobile": "Navigation mobile",
    "footer.navigation": "Navigation",
    "footer.contact": "Contact",
    "footer.follow": "Suivez-nous",
    "footer.rights": "Tous droits réservés.",
    "footer.tagline": "Fait de voix, de souffle et de liens.",
  },
  mg: {
    "nav.home": "Fandraisana",
    "nav.choir": "Ny antoko mpihira",
    "nav.about": "Ny antoko mpihira",
    "nav.aboutDesc": "Ny tantintsika sy ny iraka ataontsika",
    "nav.members": "Mpikambana",
    "nav.membersDesc": "Mpihira sy mpitendry mozika",
    "nav.join": "Hiara-miasa aminay",
    "nav.events": "Zava-nitranga",
    "nav.news": "Vaovao",
    "nav.media": "Media",
    "nav.videos": "Horonan-tsary",
    "nav.videosDesc": "Hira sy fampisehoana an-tsary",
    "nav.gallery": "Galeria",
    "nav.galleryDesc": "Ireo fotoana saritina",
    "nav.contact": "Mifandraisa aminay",
    "nav.open": "Hanokatra ny menu",
    "nav.close": "Hanidy ny menu",
    "nav.main": "Navigation lehibe",
    "nav.mobile": "Navigation finday",
    "footer.navigation": "Tetikasa",
    "footer.contact": "Fifandraisana",
    "footer.follow": "Araho izahay",
    "footer.rights": "Zo rehetra voaaro.",
    "footer.tagline": "Namboarina tamin'ny feo, Fofon'aina ary fifampiankinana.",
  },
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem("ezrahita-language");
    return saved === "fr" ? "fr" : "mg";
  });
  const [transition, setTransition] = useState<"out" | "in" | null>(null);
  const transitionTimers = useRef<number[]>([]);

  const changeLocale = useCallback((nextLocale: Locale) => {
    if (nextLocale === locale) return;

    transitionTimers.current.forEach(window.clearTimeout);
    transitionTimers.current = [];
    setTransition("out");
    transitionTimers.current.push(window.setTimeout(() => {
      setLocale(nextLocale);
      setTransition("in");
      transitionTimers.current.push(window.setTimeout(() => {
        setTransition(null);
        transitionTimers.current = [];
      }, 260));
    }, 180));
  }, [locale]);

  useEffect(() => () => {
    transitionTimers.current.forEach(window.clearTimeout);
  }, []);

  useEffect(() => {
    localStorage.setItem("ezrahita-language", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    setLocale: changeLocale,
    t: (key) => translations[locale][key] ?? translations.fr[key] ?? key,
  }), [locale, changeLocale]);

  return (
    <I18nContext.Provider value={value}>
      <div className={transition ? `language-transition-${transition}` : undefined}>
        {children}
      </div>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
}

export function getNavItems(locale: Locale) {
  const fr = locale === "fr";
  return [
    [fr ? "Accueil" : "Fandraisana", "/home"],
    {
      label: fr ? "Le chœur" : "Ny antoko mpihira",
      items: [
        {
          label: fr ? "Notre chorale" : "Ny antoko mpihira",
          href: "/about",
          description: fr ? "Notre histoire et notre mission" : "Ny tantintsika sy ny iraka ataontsika",
        },
        {
          label: fr ? "Histoire" : "Tantara",
          href: "/history",
          description: fr ? "Les grandes étapes d'Ezrahita" : "Ireo dingana lehibe tao Ezrahita",
        },
        {
          label: fr ? "Membres" : "Mpikambana",
          href: "/members",
          description: fr ? "Choristes et musiciens du groupe" : "Mpihira sy mpitendry mozika",
        },
      ],
      footer: [fr ? "Nous rejoindre" : "Hiara-miasa aminay", "/contact"],
    },
    [fr ? "Événements" : "Zava-nitranga", "/events"],
    [fr ? "Actualités" : "Vaovao", "/news"],
    {
      label: fr ? "Médias" : "Media",
      items: [
        {
          label: fr ? "Vidéos" : "Horonan-tsary",
          href: "/videos",
          description: fr ? "Clips et concerts en vidéo" : "Hira sy fampisehoana an-tsary",
        },
        {
          label: fr ? "Galerie" : "Galeria",
          href: "/gallery",
          description: fr ? "Les moments en photos" : "Ireo fotoana saritina",
        },
      ],
    },
  ];
}

export function localizeVoice(locale: Locale, id: string) {
  if (locale === "fr") return null;
  const voices: Record<string, { title: string; description: string }> = {
    "1er": { title: "Feo voalohany", description: "Izy ireo no mitondra ny feon-kira sy ny feo avo mamirapiratra." },
    "2e": { title: "Feo faharoa", description: "Izy ireo no manamafy ny firindrana sy manome halaliny ny hira." },
    "3e": { title: "Feo fahatelo", description: "Izy ireo no manampy hery sy mampiavaka ny feon'ny antoko." },
    Basse: { title: "Beso", description: "Izy ireo no mametraka ny fototra sy mitondra ny feo iva." },
  };
  return voices[id] ?? null;
}

export function localizeMember(locale: Locale, member: any) {
  if (locale === "fr") return member;
  const roles: Record<string, string> = {
    Choriste: "Mpihira",
    Musicien: "Mpitendry",
    President: "Filoha",
    Choeur: "Antoko mpihira",
    Tenor: "Tenora",
    Basse: "Beso",
  };
  const instruments: Record<string, string> = {
    Violon: "Lokanga",
    "Guitare basse et Piano": "Gitara beso sy piano",
    Guitare: "Gitara",
    Trompette: "Trompet",
    Batterie: "Amponga",
  };
  const memberRoles: Record<string, string> = {
    "1": "Filoha AME",
    "2": "Antoko mpihira · Feo voalohany",
    "3": "Mpihira · Feo IV",
    "4": "Beso",
    "5": "Antoko mpihira · Feo voalohany",
    "6": "Mpihira · Feo voalohany",
    "7": "Beso",
    "8": "Tenora",
    "9": "Tenora · Mpihira tokana",
    "10": "Feo voalohany",
    "11": "Tenora",
    "12": "Mpihira mavitrika · Feo faharoa",
    "13": "Beso",
    "14": "Mpitendry · Lokanga",
    "15": "Mpitendry · Gitara beso sy piano",
    "16": "Mpitendry · Gitara",
    "17": "Mpitendry · Trompetra",
    "18": "Mpitendry · Amponga",
  };
  const role = memberRoles[member.id] ?? (
    member.instrument
      ? `Mpitendry · ${instruments[member.instrument] ?? member.instrument}`
      : (roles[member.role] ?? "Mpikambana")
  );
  const instrument = member.instrument ? (instruments[member.instrument] ?? member.instrument) : undefined;
  const bios: Record<string, string> = {
    "1": "Filoha Lanto no andry fanohanana ny antoko, izany izay manentana antsika handroso.",
    "2": "Arisoa dia iray amin'ireo mpikambana vaovao ao amin'ny feo voalohany.",
    "3": "Iray amin'ireo singa tena ilaina sy mpitendry ao amin'ny vondrona.",
    "4": "Rinoh dia anisan'ny vondrona hatramin'ny taona maro ary mitondra ny fomba mampiavaka azy.",
    "5": "Rinah dia mpikambana mavitrika, mpitantana hira, feo voalohany, mpitarika antoko sy Mpampianatra hira ihany koa",
    "6": "Iray amin'ireo tompon'andraikitra amin'ny hira ary mpitarika antoko TAME.",
    "7": "Anisan'ny mpikambana tranainy indrindra ankehitriny ao amin'ny vondrona.",
    "8": "Ray ho an'ny tanora, mipetraka ao amin'ny toerana tenor izy.",
    "9": "Tsiky, araka ny anarany, dia mpampihomehy ao amin'ny vondrona nefa mpitondra tenor ihany koa",
    "10": "Feo voalohany feno angovo, vonona handray anjara hatrany",
    "11": "Tenora tanora mavitrika.",
    "12": "Iray amin'ny mpikambana mavitrika indrindra ao amin'ny feo faharoa.",
    "13": "Mpikambana ao amin'ny feo beso.",
    "14": "Prisca dia lokanga tanora mampiray ny naoty amin'ny fahaizany.",
    "15": "Fitahiana dia mampiasa ny sofina mozika amin'ny fanampiana sy fandrafetana hira.",
    "16": "Ranto mihira ao amin'ny tenor ary manampy ny vondrona eny an-kira.",
    "17": "Setra manampy ny antoko hatramin'ny 2010 ary anisan'ny mpitendry taloha.",
    "18": "Rinoh no manetsika ny mpihaino amin'ny gadona.",
  };
  return { ...member, role, instrument, bio: bios[member.id] ?? member.bio };
}

export function localizeEvent(locale: Locale, event: any) {
  if (locale === "fr") return event;
  const types: Record<string, string> = {
    Concert: "Fampisehoana",
    Atelier: "Atrik",
    "Célébration": "Fankalazana",
    Sortie: "Fitsangatsanganana",
  };
  const titles: Record<string, string> = {
    "10": "Fampisehoana lehibe isan-taona",
    "1": "Fampisehoana mamaranana ny taona",
    "2": "Atrik'asa fifanakalozan-kevitra miaraka amin'ny Jeneraly Désiré RAMAKAVELO",
    "3": "Fiambenana Krismasy",
    "4": "Fitsangatsanganana taorian'ny fampisehoana",
    "5": "Alatsinain'ny Paska",
    "6": "Lalao baolina kitra FIOMBONANA",
    "7": "Sakafo atoandro an-kafaliana",
    "8": "Lanonan'ny lalao video",
    "9": "Fampisehoana ny andron'ny Paska",
  };
  const descriptions: Record<string, string> = {
    "10": "Andao hihaona amin'ny 29 Novambra 2026, tahaka ny isan-taona, ho an'ny fankalazana ny faha-65 taonantsika. Tongava maro!",
    "1": "Ny fampisehoana lehibe isan-taona mampiray ny repertory rehetra natsotsika tamin'ity taona ity.",
    "2": "Tolona misokatra ho an'ny rehetra hahafantarana ny tsiambaratelon'ny fifandraisana maharitra.",
    "3": "Fiambenana iombonana miaraka amin'ny sakafo miavaka.",
    "4": "Namintina ny fitsangatsanganan'ny Ezrahita taorian'ny fampisehoana lehibe.",
    "5": "Sarimihetsika momba ny fitsangatsanganana Paska.",
    "6": "Fotoana fifanakalozan-kevitra ara-panatanjahantena.",
    "7": "Fandaharana feno hafaliana hankalazana ny andron'ny fahavaratra.",
    "8": "Ezrahita sy ireo tanora mahay amin'ny lalao video.",
    "9": "Fankalazana ny Alahady Paska.",
  };
  const months: Record<string, string> = {
    Janv: "Jan", Janvier: "Jan",
    Fév: "Feb", Février: "Feb",
    Mar: "Mar", Mars: "Mar",
    Avr: "Apr", Avril: "Apr",
    Mai: "May",
    Juin: "Juny",
    Juil: "Jol",
    Août: "Aug",
    Sept: "Sep",
    Oct: "Oct",
    Nov: "Nov",
    Déc: "Des", Decembre: "Des",
  };
  return {
    ...event,
    type: types[event.type] ?? event.type,
    title: titles[event.id] ?? event.title,
    description: descriptions[event.id] ?? event.description,
    location: "FJKM Ambohimanandray Filadelfia, Antananarivo",
    month: months[event.month] ?? event.month,
    date: event.date
      .replace("Janvier", "Janvier")
      .replace("Février", "Febroary")
      .replace("Mars", "Martsa")
      .replace("Avril", "Aprily")
      .replace("Mai", "May")
      .replace("Juin", "Jona")
      .replace("Juillet", "Jolay")
      .replace("Août", "Aogositra")
      .replace("Septembre", "Septambra")
      .replace("Octobre", "Oktobra")
      .replace("Novembre", "Novambra")
      .replace("Décembre", "Desambra"),
  };
}

export function localizeNews(locale: Locale, article: any) {
  if (locale === "fr") return article;
  const categories: Record<string, string> = {
    Annonces: "Fanambarana",
    Communauté: "Fiarahamonina",
    Portraits: "Tantara",
    Coulisses: "Ao ambadika",
    Concerts: "Fampisehoana",
    Activités: "Hetsika",
  };
  const titles: Record<string, string> = {
    "1": "Misokatra ho an'ny vanim-potoana vaovao i Ezrahita",
    "2": "Lalao baolina kitra eo amin'ny vondrona",
    "3": "Fifampiarahana amin'ireo Maintimolaly",
    "4": "Ao ambadiky ny famerenana farany",
    "5": "Tantaran'ny fampisehoana fahavaratra",
    "6": "Atrik'asa feo nandritra ny herinandro",
    "7": "Ezrahita sy ny namany",
    "8": "Ora vaovao amin'ny Famerenan-kira",
    "9": "Niverina ny mpitarika antoko Hery",
  };
  const excerpts: Record<string, string> = {
    "1": "Miverina ny fizahana mba hiditra amin'ny antoko mpihira amin'ny volana oktobra, ho an'ny feo rehetra.",
    "2": "Manomboka mandainga lalao baolina kitra eo anelanelan'ny vondrona ny antoko.",
    "3": "Fifampiarahana, fihomehezana ary famerenana ny fanazaran-tena ho an'ny mpihira taloha.",
    "4": "Tolakandro mahazatra, feno fanazaran-peo, fihomehezana ary fandrafetana ny endrika feo.",
    "5": "Feno mpijery ny fampisehoana isan-taona: misaotra ireo rehetra nirotsaka.",
    "6": "Fiverenana amin'ny Atrik'asa mafy momba ny Fofon'aina sy ny fandrindrana ny feo.",
    "7": "Ny vondrona sy ireo tanora mifaly mba ho iray sy haneho ny fifankatiavana.",
    "8": "Alarobia alina no fotoana fanazaran-tena vaovao mba hanamora ny fidiran'ny rehetra.",
    "9": "Hery niverina tamin'ny fanohizana ny asany nandritra ny roa ambin'ny folo taona tao Ezrahita.",
  };
  return {
    ...article,
    category: categories[article.category] ?? article.category,
    title: titles[article.id] ?? article.title,
    excerpt: excerpts[article.id] ?? article.excerpt,
    date: article.date
      .replace("janvier", "janvier")
      .replace("février", "febroary")
      .replace("mars", "martsa")
      .replace("avril", "aprily")
      .replace("mai", "may")
      .replace("juillet", "jolay")
      .replace("août", "aogositra")
      .replace("septembre", "septambra")
      .replace("octobre", "oktobra")
      .replace("novembre", "novambra")
      .replace("décembre", "desambra"),
  };
}

export function localizeVideo(locale: Locale, video: any) {
  if (locale === "fr") return video;
  const periods: Record<string, string> = {
    Récent: "Vaovao",
    Ancien: "Taloha",
  };
  return {
    ...video,
    category: "Hira",
    period: periods[video.period] ?? video.period,
    description:
      video.group === "TAME"
        ? " Hira an-tsary avy amin'ny Taninketsan'ny Antoko Mpihira Ezrahita"
        : "Hira an-tsary iray avy amin'ny Ezrahita.",
  };
}

export function localizeAlbum(locale: Locale, album: string) {
  if (locale === "fr") return album;
  const albums: Record<string, string> = {
    Atelier: "Atrik'asa",
    Concert: "Fampisehoana",
    Evenement: "Hetsika",
    Repetition: "Famerenan-kira",
  };
  return albums[album] ?? album;
}

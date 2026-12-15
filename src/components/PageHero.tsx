export default function PageHero({ eyebrow, title, text, illustration, illustrationAlt, illustrationBackground = false, illustrationBackgroundClassName = "" }) {
  return (
    <section className={`relative pt-[150px] pb-[75px] md:pt-[180px] md:pb-[90px] text-white bg-ink ${illustrationBackground ? "isolate overflow-hidden" : ""}`}>
      {illustration && illustrationBackground && (
        <img
          src={illustration}
          alt={illustrationAlt}
          className={`pointer-events-none absolute -right-5 md:right-28 -bottom-[12%] z-0 h-[80%] w-auto max-w-none object-contain object-right-bottom opacity-[0.4] sm:h-[96%] sm:opacity-[0.4] md:h-[104%] md:opacity-[0.6] ${illustrationBackgroundClassName}`}
          loading="lazy"
        />
      )}
      <div className={`relative z-[1] w-[min(1180px,calc(100%-48px))] mx-auto ${illustration && !illustrationBackground ? "grid md:grid-cols-[minmax(0,1fr)_300px] items-center gap-5 md:gap-8" : ""}`}>
        <div>
          <div className="eyebrow text-[#ffb5b1]">{eyebrow}</div>
          <h1 className="font-serif text-[clamp(3rem,7vw,5.8rem)] leading-[0.92] tracking-[-0.035em] mt-[18px] font-semibold">
            {title}
          </h1>
          <p className="max-w-[520px] mt-[25px] text-white/65 leading-[1.7]">{text}</p>
        </div>
        {illustration && !illustrationBackground && (
          <img
            src={illustration}
            alt={illustrationAlt}
            className="justify-self-center md:justify-self-end w-[155px] h-[185px] sm:w-[205px] sm:h-[245px] md:w-[290px] md:h-[320px] object-contain"
            loading="lazy"
          />
        )}
      </div>
    </section>
  );
}

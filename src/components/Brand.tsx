import { Link } from "wouter";

/**
 * The "Ezrahita" logo mark + wordmark, used in the header and footer.
 */
export default function Brand({ className = "" }) {
  return (
    <Link
      href="/home"
      aria-label="Ezrahita, accueil"
      className={`inline-flex items-center gap-[12px] text-[18px] font-bold tracking-[-0.02em] whitespace-nowrap ${className}`}
    >
      <img
        src="/ame-logo.png"
        alt="Logo Ezrahita"
        className="w-[60px] h-[60px] p-1 object-contain rounded-[10px] bg-white shadow-[0_4px_12px_rgba(11,31,58,0.22)]"
      />
      <span>Ezrahita<small className="block mt-0.5 text-[8px] font-semibold tracking-[0.22em] uppercase opacity-65">Antoko Mpihira Ezrahita</small></span>
    </Link>
  );
}

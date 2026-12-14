import { useState } from "react";
import { stats } from "../data";
import { useI18n } from "../Langue";

const BORDER_CLASSES = [
  "border-r border-line",
  "border-r border-line",
  "",
];

const GROUPS = ["Sokajy 1", "Sokajy 2", "Sokajy 3"];

function createRandomCounts() {
  const first = 1 + Math.floor(Math.random() * 119);
  const second = 1 + Math.floor(Math.random() * (118 - first));
  return [first, second, 120 - first - second];
}

export default function StatStrip() {
  const { locale } = useI18n();
  const mg = locale === "mg";
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [memberCounts] = useState(createRandomCounts);

  return (
    <div className="relative z-[2] w-[min(1180px,calc(100%-48px))] mx-auto -mt-[25px] md:-mt-[62px]">
      <div className="grid grid-cols-3 rounded-[20px] overflow-hidden bg-white shadow-[0_16px_50px_rgba(11,31,58,0.12)]">
        {stats.map((stat, index) => (
          <div key={stat.label} className={`py-[22px] px-3 sm:px-5 md:py-[27px] md:px-8 text-center md:text-left ${BORDER_CLASSES[index]}`}>
            <div
              aria-live={index === 0 ? "polite" : undefined}
              className="text-cobalt font-serif text-[32px] sm:text-[38px] md:text-[45px] leading-[0.9] tracking-[-0.04em]"
            >
              {index === 0 && selectedGroup !== null ? memberCounts[selectedGroup] : stat.value}
              {stat.suffix}
            </div>
            <div className="mt-[7px] text-muted text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em]">
              {index === 0 && selectedGroup !== null
                ? `${mg ? "Mpihira" : "Choristes"} · ${GROUPS[selectedGroup]} · ${mg ? "vonjimaika" : "provisoire"}`
                : mg
                  ? (index === 0 ? "Mpihira mavitrika" : index === 1 ? "Fampisehoana isan-taona" : "Taona nisiana")
                  : stat.label}
            </div>
          </div>
        ))}
      </div>
      <div
        role="group"
        aria-label="Statistiques par Sokajy"
        className="mt-3 flex justify-center gap-2 sm:gap-3"
      >
        {GROUPS.map((group, index) => (
          <button
            key={group}
            type="button"
            aria-pressed={selectedGroup === index}
            onClick={() => setSelectedGroup(index)}
            className={`min-w-0 flex-1 max-w-[190px] rounded-full border px-3 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold transition-colors ${
              selectedGroup === index
                ? "border-cobalt/40 bg-[#eef3ff] text-cobalt shadow-[0_3px_10px_rgba(29,78,216,0.08)]"
                : "border-line bg-white/90 text-muted hover:border-cobalt/30 hover:bg-white hover:text-cobalt"
            }`}
          >
            {group}
          </button>
        ))}
      </div>
    </div>
  );
}

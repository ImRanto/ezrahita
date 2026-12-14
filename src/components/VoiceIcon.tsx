import { AudioLines, Mic, Music, Music2 } from "lucide-react";

export const VOICE_ICON_STYLES = {
  "1er": "text-cobalt bg-[#eef3ff]",
  "2e": "text-coral bg-coral-soft",
  "3e": "text-[#7b61c9] bg-[#f0edff]",
  Basse: "text-[#197c66] bg-[#e5f8f0]",
};

const VOICE_ICONS = {
  "1er": Music2,
  "2e": Music,
  "3e": Mic,
  Basse: AudioLines,
};

export default function VoiceIcon({ voice, className = "mb-[55px]" }) {
  const Icon = VOICE_ICONS[voice.id] ?? Music2;
  return (
    <div
      className={`grid place-items-center w-11 h-11 rounded-[13px] ${VOICE_ICON_STYLES[voice.id]} ${className}`}
    >
      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
    </div>
  );
}

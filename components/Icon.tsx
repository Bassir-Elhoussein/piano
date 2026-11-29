import type { IconName } from "@/lib/menu";

const PATHS: Record<IconName, React.ReactNode> = {
  cup: (<><path d="M9 18h26v10a11 11 0 0 1-11 11h-4A11 11 0 0 1 9 28z" /><path d="M35 21h3a5 5 0 0 1 0 10h-4" /><path d="M17 8c-2 3 2 4 0 7M24 6c-2 3 2 5 0 9M31 8c-2 3 2 4 0 7" /><path d="M6 43h34" /></>),
  croissant: (<><path d="M6 30c4-12 12-18 18-18s14 6 18 18c-4 2-8 1-10-1-2 3-5 4-8 4s-6-1-8-4c-2 2-6 3-10 1z" /><path d="M17 15l3 14M31 15l-3 14M24 12v19" /></>),
  leaf: (<><path d="M8 40C8 20 20 8 40 8c0 20-12 32-32 32z" /><path d="M8 40L30 18M18 30h8M22 26v-8" /></>),
  pasta: (<><path d="M5 24h38a19 14 0 0 1-38 0z" /><path d="M14 24c0-6 4-10 4-16M22 24c0-6-3-10 0-16M30 24c0-5 4-9 2-15" /><path d="M36 4l-8 20" /></>),
  pizza: (<><path d="M24 44L6 10a32 32 0 0 1 36 0z" /><path d="M8 14a28 28 0 0 1 32 0" /><circle cx="20" cy="20" r="2.5" /><circle cx="28" cy="24" r="2.5" /><circle cx="24" cy="32" r="2" /></>),
  burger: (<><path d="M8 20a16 11 0 0 1 32 0z" /><path d="M6 26h36M8 31h32" /><path d="M9 36h30a3 3 0 0 1-3 4H12a3 3 0 0 1-3-4z" /></>),
  cloche: (<><path d="M6 36h36M8 36a16 16 0 0 1 32 0" /><circle cx="24" cy="16" r="2.5" /><path d="M4 41h40" /></>),
  crepe: (<><rect x="8" y="10" width="32" height="28" rx="3" /><path d="M8 19h32M8 29h32M18 10v28M30 10v28" /></>),
  gelato: (<><path d="M15 22l9 22 9-22" /><path d="M13 22a11 11 0 0 1 22 0z" /><path d="M17 13a7 7 0 0 1 14 0" /></>),
  note: (<><path d="M18 36V10l20-4v26" /><circle cx="13" cy="36" r="5" /><circle cx="33" cy="32" r="5" /><path d="M18 16l20-4" /></>),
  moon: <path d="M30 6a18 18 0 1 0 12 26A15 15 0 0 1 30 6z" />,
  bean: (<><ellipse cx="24" cy="24" rx="12" ry="17" transform="rotate(35 24 24)" /><path d="M15 36c6-6 4-16 18-24" /></>),
};

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

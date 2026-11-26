import React from "react";

export type DrinkVectorKind = "iced" | "hot" | "v60" | "matcha";

/** Arched Fraunces wordmark (used in header & footer). */
export function ArchedWordmark({
  id,
  width = 142,
  height = 36,
  className,
}: {
  id: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 48" width={width} height={height} className={className} aria-label="HeadwayBrew">
      <defs>
        <path id={id} d="M 12,38 Q 90,7 168,38" />
      </defs>
      <text
        fill="#11223E"
        fontFamily="var(--font-fraunces), Georgia, serif"
        fontSize="21"
        fontWeight="700"
        textAnchor="middle"
      >
        <textPath href={`#${id}`} startOffset="50%">
          HeadwayBrew
        </textPath>
      </text>
    </svg>
  );
}

/** Monochrome Midnight Navy line-art drink icons for shop cards & menu thumbnails. */
export function DrinkVector({
  kind = "iced",
  size = 46,
}: {
  kind?: DrinkVectorKind;
  size?: number;
}) {
  if (kind === "hot") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M19 9 C17 6 21 4 19 2" stroke="#11223E" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M28 9 C26 6 30 4 28 2" stroke="#11223E" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M13 16 L35 16 L31 41 L17 41 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M14.5 24 L33.5 24 L32.5 34 L15.5 34 Z" fill="#11223E" />
        <rect x="11" y="12.5" width="26" height="4" rx="1.5" fill="#11223E" />
      </svg>
    );
  }
  if (kind === "v60") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M13 11 L35 11 L27 24 L21 24 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M18 24 L30 24 L34 40 L14 40 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M16 32 L32 32 L34 40 L14 40 Z" fill="#11223E" />
        <path d="M31 28 C36 28 37 34 33 35" stroke="#11223E" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "matcha") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M13 18 L35 18 L31 41 L17 41 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M15 27 C21 25 27 29 33 26 L31 41 L17 41 Z" fill="#11223E" />
        <path d="M12 18 C15 12 33 12 36 18 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M27 14 L31 4 L35 5 L31 15" stroke="#11223E" strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="13" y="13" width="22" height="5" rx="2" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" />
      <path d="M14 18 L34 18 L32 41 C32 42.5 30.5 43 29 43 L19 43 C17.5 43 16 42.5 16 41 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" />
      <path d="M15 26 C21 24 27 28 33 25 L32 41 C32 42.5 30.5 43 29 43 L19 43 C17.5 43 16 42.5 16 41 Z" fill="#11223E" />
    </svg>
  );
}

/** Infer a monochrome vector kind from a menu item name/category. */
export function pickDrinkVector(name: string, category?: string): DrinkVectorKind {
  const s = `${name} ${category ?? ""}`.toLowerCase();
  if (s.includes("matcha") || s.includes("tea") || s.includes("non-kopi")) return "matcha";
  if (s.includes("v60") || s.includes("manual") || s.includes("pour") || s.includes("drip")) return "v60";
  if (s.includes("hot") || s.includes("panas") || s.includes("latte") || s.includes("cappuccino")) return "hot";
  return "iced";
}

/** Hero centerpiece smartphone + live status + overlapping takeaway cup. */
export function HeroAppVector() {
  return (
    <svg viewBox="0 0 320 320" className="w-[270px] sm:w-[305px]" aria-label="Ilustrasi aplikasi pemesanan kopi HeadwayBrew">
      <line x1="36" y1="296" x2="286" y2="296" stroke="#11223E" strokeWidth="2" strokeLinecap="round" opacity="0.22" />
      <g stroke="#11223E" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M44 74 L48 64 L52 74 L62 78 L52 82 L48 92 L44 82 L34 78 Z" fill="#11223E" stroke="none" />
        <ellipse cx="268" cy="74" rx="11" ry="7" transform="rotate(-30 268 74)" fill="#FFFFFF" />
        <path d="M260 78 Q268 74 276 70" />
        <path d="M254 128 C264 124 270 132 278 128" opacity="0.5" />
        <circle cx="42" cy="186" r="4" fill="#11223E" stroke="none" opacity="0.25" />
      </g>
      <rect x="74" y="28" width="154" height="262" rx="22" fill="#EEF2F7" />
      <rect x="66" y="20" width="154" height="262" rx="22" fill="#FFFFFF" stroke="#11223E" strokeWidth="2.5" />
      <line x1="126" y1="34" x2="160" y2="34" stroke="#11223E" strokeWidth="2.5" strokeLinecap="round" />
      <text x="143" y="58" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="13" fontWeight="700" fill="#11223E">
        HeadwayBrew
      </text>
      <line x1="80" y1="68" x2="206" y2="68" stroke="#DCE2EB" strokeWidth="1.5" />
      <rect x="80" y="78" width="126" height="82" rx="10" fill="#11223E" />
      <circle cx="94" cy="94" r="3.5" fill="#FFFFFF" />
      <text x="103" y="97" fontFamily="var(--font-plus-jakarta-sans), sans-serif" fontSize="8.5" fontWeight="600" fill="#B8C4D8">
        SEDANG DIRACIK
      </text>
      <text x="90" y="121" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="20" fontWeight="700" fill="#FFFFFF">
        ~4 menit
      </text>
      <text x="90" y="137" fontFamily="var(--font-plus-jakarta-sans), sans-serif" fontSize="9" fill="#D5DFEE">
        Antrean ke-1 · Kopi Losari
      </text>
      <rect x="90" y="146" width="24" height="3.5" rx="1.75" fill="#FFFFFF" />
      <rect x="118" y="146" width="24" height="3.5" rx="1.75" fill="#FFFFFF" />
      <rect x="146" y="146" width="24" height="3.5" rx="1.75" fill="#FFFFFF" />
      <rect x="174" y="146" width="22" height="3.5" rx="1.75" fill="rgba(255,255,255,0.28)" />
      <rect x="80" y="170" width="126" height="58" rx="8" fill="#F6F8FB" stroke="#11223E" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="143" y="186" textAnchor="middle" fontFamily="var(--font-plus-jakarta-sans), sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="1" fill="#526077">
        KODE PENGAMBILAN
      </text>
      <text x="143" y="214" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="24" fontWeight="700" letterSpacing="4" fill="#11223E">
        4829
      </text>
      <text x="82" y="246" fontFamily="var(--font-plus-jakarta-sans), sans-serif" fontSize="9.5" fontWeight="700" fill="#11223E">
        2× Es Kopi Susu Aren
      </text>
      <text x="82" y="260" fontFamily="var(--font-geist-mono), monospace" fontSize="9" fill="#526077">
        LUNAS · QRIS
      </text>
      <g transform="translate(184, 152)">
        <path d="M36 8 C31 -2 43 -6 38 -15" fill="none" stroke="#11223E" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M52 6 C47 -4 59 -8 54 -17" fill="none" stroke="#11223E" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M14 28 L80 28 L76 17 C74 13 70 12 64 12 L30 12 C24 12 20 13 18 17 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="8" y="27" width="78" height="10" rx="3" fill="#11223E" />
        <path d="M16 37 L78 37 L69 138 C68.5 142 66 144 62 144 L32 144 C28 144 25.5 142 25 138 Z" fill="#FFFFFF" stroke="#11223E" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M19 66 L75 66 L72 108 L22 108 Z" fill="#11223E" />
        <circle cx="47" cy="87" r="11" fill="#FFFFFF" />
        <path d="M42 87 L45.5 90.5 L53 83" fill="none" stroke="#11223E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Centered mini monochrome coffee jar for footer. */
export function FooterJarVector() {
  return (
    <svg viewBox="0 0 140 190" width="115" aria-hidden="true">
      <path d="M84 92 L102 14 L110 16 L92 94" fill="#FFFFFF" stroke="#11223E" strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="70" cy="64" rx="34" ry="5.5" fill="#FFFFFF" stroke="#11223E" strokeWidth="2.2" />
      <path d="M36 64 L36 76 C36 80, 104 80, 104 76 L104 64" fill="#FFFFFF" stroke="#11223E" strokeWidth="2.2" />
      <path d="M38 78 C30 82, 29 90, 29 100 L29 164 C29 175, 36 180, 48 180 L92 180 C104 180, 111 175, 111 164 L111 100 C111 90, 110 82, 102 78" fill="#FFFFFF" stroke="#11223E" strokeWidth="2.2" />
      <path d="M30 102 C48 96, 62 106, 76 100 C90 95, 100 100, 110 98 L110 164 C110 174, 104 179, 92 179 L48 179 C36 179, 30 174, 30 164 Z" fill="#11223E" />
      <defs>
        <path id="footer-jar-arch" d="M 38,142 Q 70,126 102,142" />
      </defs>
      <text fill="#FFFFFF" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="11" fontWeight="700" textAnchor="middle">
        <textPath href="#footer-jar-arch" startOffset="50%">
          HeadwayBrew
        </textPath>
      </text>
    </svg>
  );
}

/** 3-step illustrated vectors for HowItWorks. */
export function StepIllustration({ step }: { step: 1 | 2 | 3 }) {
  if (step === 1) {
    return (
      <svg viewBox="0 0 140 110" width="130" aria-hidden="true">
        <rect x="42" y="8" width="56" height="94" rx="8" fill="#FFFFFF" stroke="#11223E" strokeWidth="2" />
        <line x1="58" y1="16" x2="82" y2="16" stroke="#11223E" strokeWidth="2" strokeLinecap="round" />
        <path d="M56 36 L84 36 L81 66 L59 66 Z" fill="#11223E" />
        <rect x="52" y="31" width="36" height="5" rx="2" fill="#FFFFFF" stroke="#11223E" strokeWidth="2" />
        <rect x="52" y="76" width="36" height="14" rx="2" fill="#11223E" />
        <text x="70" y="86" textAnchor="middle" fontFamily="var(--font-plus-jakarta-sans), sans-serif" fontSize="7.5" fontWeight="600" fill="#FFFFFF">
          PESAN
        </text>
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg viewBox="0 0 140 110" width="130" aria-hidden="true">
        <rect x="34" y="10" width="72" height="90" rx="6" fill="#FFFFFF" stroke="#11223E" strokeWidth="2" />
        <rect x="46" y="22" width="48" height="48" rx="3" fill="#FFFFFF" stroke="#11223E" strokeWidth="1.8" />
        <rect x="51" y="27" width="13" height="13" fill="#11223E" />
        <rect x="76" y="27" width="13" height="13" fill="#11223E" />
        <rect x="51" y="52" width="13" height="13" fill="#11223E" />
        <rect x="68" y="44" width="9" height="9" fill="#11223E" />
        <rect x="79" y="55" width="10" height="10" fill="#11223E" />
        <text x="70" y="87" textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize="9.5" fontWeight="600" fill="#11223E">
          QRIS
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 110" width="130" aria-hidden="true">
      <rect x="16" y="24" width="108" height="64" rx="6" fill="#FFFFFF" stroke="#11223E" strokeWidth="2" />
      <line x1="16" y1="48" x2="124" y2="48" stroke="#11223E" strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="70" y="40" textAnchor="middle" fontFamily="var(--font-plus-jakarta-sans), sans-serif" fontSize="8.5" fontWeight="700" letterSpacing="1" fill="#11223E">
        SIAP DIAMBIL
      </text>
      <text x="70" y="76" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="24" fontWeight="700" fill="#11223E">
        4829
      </text>
    </svg>
  );
}

/** Subtle white line-art doodles for the navy Owner split panel. */
export function OwnerDoodleBg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.085]"
      viewBox="0 0 560 400"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(26, 22) rotate(-12)">
          <path d="M8 22 L42 22 L38 60 L12 60 Z" />
          <rect x="4" y="15" width="42" height="7" rx="2" />
          <path d="M20 8 C17 2 24 0 21 -5" />
          <path d="M31 8 C28 2 35 0 32 -5" />
        </g>
        <g transform="translate(442, 26) rotate(18)">
          <ellipse cx="22" cy="14" rx="16" ry="10" />
          <path d="M8 14 Q22 10 36 14" />
        </g>
        <path d="M518 82 L522 72 L526 82 L536 86 L526 90 L522 100 L518 90 L508 86 Z" />
        <g transform="translate(18, 176) rotate(14)">
          <rect x="0" y="10" width="32" height="16" rx="4" />
          <line x1="32" y1="18" x2="72" y2="18" strokeWidth="4" />
          <path d="M12 26 L12 34 M20 26 L20 34" />
        </g>
        <g transform="translate(474, 168) rotate(-10)">
          <circle cx="24" cy="24" r="20" />
          <path d="M24 14 L24 24 L32 28" />
          <line x1="18" y1="1" x2="30" y2="1" />
        </g>
        <g transform="translate(48, 304) rotate(-8)">
          <path d="M0 0 L52 0 L52 62 L44 56 L36 62 L28 56 L20 62 L12 56 L0 62 Z" />
          <line x1="10" y1="16" x2="42" y2="16" />
          <line x1="10" y1="28" x2="34" y2="28" />
          <line x1="10" y1="40" x2="38" y2="40" />
        </g>
        <g transform="translate(248, 326) rotate(-22)">
          <ellipse cx="18" cy="12" rx="14" ry="8.5" />
          <path d="M6 12 Q18 8 30 12" />
        </g>
        <path d="M170 52 C192 38, 212 64, 236 48" />
        <path d="M332 346 C356 332, 378 358, 404 342" />
        <g transform="translate(454, 294) rotate(10)">
          <path d="M4 6 L52 6 L34 32 L22 32 Z" />
          <path d="M16 32 L40 32 L48 64 L8 64 Z" />
          <path d="M42 40 C52 40 53 52 45 54" />
        </g>
      </g>
    </svg>
  );
}

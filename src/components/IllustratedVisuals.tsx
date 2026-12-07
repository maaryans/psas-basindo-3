import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Gamepad2,
  HeartHandshake,
  HelpCircle,
  MessageCircle,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';

export const STORY_IMAGES = {
  hero: './src/assets/images/hero_belajar_kelas_tiga_1796649304919.jpg',
  bab1: './src/assets/images/ilustrasi_bab_satu_bermain_1796649304790.jpg',
  bab2: './src/assets/images/ilustrasi_bab_dua_kawan_1796649304670.jpg',
  bab3: './src/assets/images/ilustrasi_bab_tiga_semangat_1796649305358.jpg',
  bab4: './src/assets/images/ilustrasi_bab_empat_senyum_1796649306075.jpg',
  trophy: './src/assets/images/ilustrasi_piala_prestasi_1796649306062.jpg',
};

export function getBabImage(babNumber: number): string {
  switch (babNumber) {
    case 1:
      return STORY_IMAGES.bab1;
    case 2:
      return STORY_IMAGES.bab2;
    case 3:
      return STORY_IMAGES.bab3;
    case 4:
      return STORY_IMAGES.bab4;
    default:
      return STORY_IMAGES.hero;
  }
}

export const BabIcon: React.FC<{ babNumber: number; className?: string }> = ({
  babNumber,
  className = 'h-5 w-5',
}) => {
  switch (babNumber) {
    case 1:
      return <Gamepad2 className={className} aria-hidden="true" />;
    case 2:
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 3:
      return <Compass className={className} aria-hidden="true" />;
    case 4:
      return <Palette className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
};

export const ResilientIllustration: React.FC<{
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}> = ({ src, alt, fallbackTitle, className = 'h-full w-full object-cover' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-100 via-amber-50 to-emerald-100 p-4 text-center dark:from-slate-800 dark:via-slate-800 dark:to-slate-900">
        <BookOpen className="h-8 w-8 text-sky-700 dark:text-sky-400" aria-hidden="true" />
        <span className="font-display text-xs font-semibold text-slate-700 dark:text-slate-200">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

/* Custom colorful SVG illustrations for Grade 3 objects in Game & Bab 1 */
export const BendaSvgIllustration: React.FC<{ itemName: string; className?: string }> = ({
  itemName,
  className = 'h-20 w-20',
}) => {
  const lower = itemName.toLowerCase();

  if (lower.includes('sendok') || lower.includes('wajan')) {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#FEF3C7" />
        <ellipse cx="30" cy="24" rx="7" ry="10" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        <rect x="28" y="34" width="4" height="28" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        <path d="M46 16 V28 M50 16 V28 M54 16 V28 M46 28 C46 33 54 33 54 28" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="48" y="32" width="4" height="30" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
      </svg>
    );
  }

  if (lower.includes('bantal') || lower.includes('selimut')) {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#E0F2FE" />
        <rect x="16" y="25" width="48" height="30" rx="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
        <path d="M22 33 Q40 38 58 33" stroke="#E0F2FE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="23" cy="29" r="2.5" fill="#FEF08A" />
        <circle cx="57" cy="49" r="2.5" fill="#FEF08A" />
      </svg>
    );
  }

  if (lower.includes('bunga') || lower.includes('pot')) {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#DCFCE7" />
        <polygon points="26,44 54,44 49,64 31,64" fill="#EA580C" stroke="#7C2D12" strokeWidth="2" />
        <rect x="24" y="40" width="32" height="6" rx="2" fill="#F97316" stroke="#7C2D12" strokeWidth="2" />
        <path d="M40 40 V26" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        <circle cx="40" cy="22" r="5" fill="#FACC15" />
        <circle cx="33" cy="22" r="4" fill="#F43F5E" />
        <circle cx="47" cy="22" r="4" fill="#F43F5E" />
        <circle cx="40" cy="15" r="4" fill="#F43F5E" />
        <circle cx="40" cy="29" r="4" fill="#F43F5E" />
      </svg>
    );
  }

  if (lower.includes('handuk') || lower.includes('sabun')) {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#FCE7F3" />
        <rect x="20" y="22" width="22" height="36" rx="4" fill="#EC4899" stroke="#831843" strokeWidth="2" />
        <line x1="20" y1="48" x2="42" y2="48" stroke="#FBCFE8" strokeWidth="3" />
        <rect x="46" y="34" width="16" height="22" rx="6" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        <circle cx="52" cy="24" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
        <circle cx="60" cy="28" r="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#EDE9FE" />
      <rect x="18" y="24" width="44" height="24" rx="4" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
      <rect x="24" y="48" width="32" height="5" fill="#92400E" />
      <line x1="26" y1="33" x2="50" y2="33" stroke="#ECFDF5" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="26" y1="40" x2="42" y2="40" stroke="#ECFDF5" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="28" y="56" width="24" height="7" rx="2" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
    </svg>
  );
};

/* Playful SVG Scene Card for Questions & Unit Visuals */
export const QuestionSceneSticker: React.FC<{ iktpId: string; number: number }> = ({
  iktpId,
  number,
}) => {
  // Contextual stickers for visual appeal in Evaluasi
  if (iktpId === '1.4.1' || number === 42) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/30">
        <svg viewBox="0 0 64 48" className="h-12 w-16 shrink-0" aria-hidden="true">
          <circle cx="14" cy="18" r="7" fill="#0284C7" />
          <circle cx="28" cy="14" r="7" fill="#10B981" />
          <circle cx="42" cy="18" r="7" fill="#F59E0B" />
          <circle cx="22" cy="32" r="7" fill="#EC4899" />
          <circle cx="36" cy="34" r="7" fill="#8B5CF6" />
          <circle cx="50" cy="30" r="7" fill="#0EA5E9" />
        </svg>
        <span className="text-xs font-medium text-sky-900 dark:text-sky-200">
          Ilustrasi Permainan Kelereng & Olahraga Bersama
        </span>
      </div>
    );
  }

  if (iktpId === '2.3.1') {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900 dark:bg-emerald-950/30">
        <svg viewBox="0 0 64 48" className="h-12 w-16 shrink-0" aria-hidden="true">
          <ellipse cx="22" cy="30" rx="12" ry="9" fill="#16A34A" />
          <circle cx="35" cy="28" r="5" fill="#4ADE80" />
          <ellipse cx="48" cy="24" rx="5" ry="12" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="48" cy="32" r="7" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
        </svg>
        <span className="text-xs font-medium text-emerald-900 dark:text-emerald-200">
          Kartu Cerita Fakta vs Fabel (Fiksi)
        </span>
      </div>
    );
  }

  if (iktpId === '4.2.1' || iktpId === '4.4.1') {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900 dark:bg-amber-950/30">
        <svg viewBox="0 0 64 48" className="h-12 w-16 shrink-0" aria-hidden="true">
          <rect x="8" y="8" width="22" height="32" rx="3" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <rect x="34" y="8" width="22" height="32" rx="3" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <circle cx="45" cy="20" r="5" fill="#FACC15" />
          <path d="M13 18 H25 M13 25 H25 M13 32 H22" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="text-xs font-medium text-amber-900 dark:text-amber-200">
          Kartu Puisi & Gambar Ilustrasi
        </span>
      </div>
    );
  }

  return null;
};

export const BadgeStickerIcon: React.FC<{ badgeName: string; unlocked: boolean }> = ({
  badgeName,
  unlocked,
}) => {
  const color = unlocked
    ? 'text-amber-500 dark:text-amber-400'
    : 'text-slate-400 dark:text-slate-600';

  if (badgeName.includes('Bintang')) return <Star className={`h-5 w-5 ${color}`} />;
  if (badgeName.includes('Juara')) return <Trophy className={`h-5 w-5 ${color}`} />;
  if (badgeName.includes('Siap')) return <ShieldCheck className={`h-5 w-5 ${color}`} />;
  if (badgeName.includes('Penyimak')) return <Sparkles className={`h-5 w-5 ${color}`} />;
  if (badgeName.includes('Tuntas')) return <Award className={`h-5 w-5 ${color}`} />;
  return <BookOpen className={`h-5 w-5 ${color}`} />;
};

export const QuestionTypeBadgeIcon: React.FC<{ type: string }> = ({ type }) => {
  switch (type) {
    case 'pilihan_ganda':
      return <HelpCircle className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />;
    case 'benar_salah':
      return <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />;
    case 'menjodohkan':
      return <MessageCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />;
    default:
      return <PenTool className="h-5 w-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />;
  }
};

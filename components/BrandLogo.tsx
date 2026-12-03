import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/site-config';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export default function BrandLogo({
  variant = 'light',
  size = 'md',
}: BrandLogoProps) {
  const isDark = variant === 'dark';
  const boxClass = size === 'sm' ? 'w-8 h-8 rounded-md' : 'w-9 h-9 rounded-lg';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`relative ${boxClass} overflow-hidden shrink-0 ring-1 ${
          isDark
            ? 'ring-amber-300/30 bg-[#172554]'
            : 'ring-zinc-900/10 bg-[#172554] shadow-xs'
        }`}
      >
        <Image
          src="/images/define-property-logo.png"
          alt="Define Property emblem"
          fill
          priority
          sizes="40px"
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </span>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          isDark ? 'text-white' : 'text-zinc-950'
        }`}
      >
        {SITE_CONFIG.brandName}
      </span>
    </span>
  );
}

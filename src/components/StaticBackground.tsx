// src/components/StaticBackground.tsx
'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
import Image from 'next/image';

interface StaticBackgroundProps {
  /** Background image path */
  src: string;
  /** Background opacity (0-1) */
  opacity?: number;
  /** Blur amount in pixels */
  blur?: number;
  /** Additional CSS classes */
  className?: string;
  /** Background size (cover/contain) */
  size?: 'cover' | 'contain';
  /** Background position */
  position?: string;
}

export default function StaticBackground({
  src,
  opacity = 0.7,
  blur = 0,
  className = '',
  size = 'cover',
  position = 'center',
}: StaticBackgroundProps) {
  // true on the client, false during server rendering (avoids a hydration mismatch)
  const isMounted = useSyncExternalStore(subscribe, () => true, () => false);

  if (!isMounted) {
    return null;
  }

  return (
    <div 
      className={`fixed inset-0 -z-10 ${className}`}
      style={{
        opacity,
      }}
    >
      <Image
        src={src}
        alt="Background"
        fill
        className="object-cover"
        style={{
          filter: `blur(${blur}px)`,
          WebkitFilter: `blur(${blur}px)`,
          objectFit: size,
          objectPosition: position,
        }}
        priority
        quality={100}
      />
    </div>
  );
}
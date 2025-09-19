
"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface JomlaProLogoProps extends React.SVGProps<SVGSVGElement> {
  siteName?: string;
  className?: string;
}

export function JomlaProLogo({ siteName = "JomlaPro", className, ...props }: JomlaProLogoProps) {
  const [logoIconUrl, setLogoIconUrl] = useState<string | null>(null);

  useEffect(() => {
    const logoImage = PlaceHolderImages.find(img => img.id === 'logo-icon');
    if (logoImage) {
      setLogoIconUrl(logoImage.imageUrl);
    }
  }, []);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {logoIconUrl && (
        <div className="relative h-8 w-8">
          <Image
            src={logoIconUrl}
            alt="Site Logo"
            fill
            className="object-contain"
          />
        </div>
      )}
      <span className="text-2xl font-bold" style={{ fill: 'hsl(var(--foreground))' }}>{siteName}</span>
    </div>
  );
}

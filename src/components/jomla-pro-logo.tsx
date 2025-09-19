

"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { SiteSettings } from '@/lib/types';
import { defaultSiteSettings } from '@/lib/data';

interface JomlaProLogoProps extends React.SVGProps<SVGSVGElement> {
  siteName?: string;
  className?: string;
}

export function JomlaProLogo({ siteName: propSiteName, className, ...props }: JomlaProLogoProps) {
  const [logoIconUrl, setLogoIconUrl] = useState<string | null>(null);
  const [siteName, setSiteName] = useState(propSiteName || defaultSiteSettings.siteName);
  const [logoDisplay, setLogoDisplay] = useState<SiteSettings['logoDisplay']>(defaultSiteSettings.logoDisplay);

  useEffect(() => {
    // Fetch image from placeholders
    const logoImage = PlaceHolderImages.find(img => img.id === 'logo-icon');
    if (logoImage) {
      setLogoIconUrl(logoImage.imageUrl);
    }

    // Fetch site settings from localStorage
    const storedSettingsRaw = localStorage.getItem('siteSettings');
    if (storedSettingsRaw) {
        try {
            const settings: SiteSettings = JSON.parse(storedSettingsRaw);
            if (settings.siteName) setSiteName(settings.siteName);
            if (settings.logoDisplay) setLogoDisplay(settings.logoDisplay);
        } catch(e) {
            console.error("Failed to parse site settings", e);
        }
    }
  }, []);

  const showIcon = logoIconUrl && (logoDisplay === 'icon-and-text' || logoDisplay === 'icon-only');
  const showText = siteName && (logoDisplay === 'icon-and-text' || logoDisplay === 'text-only');

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showIcon && (
        <div className="relative h-8 w-8">
          <Image
            src={logoIconUrl!}
            alt="Site Logo"
            fill
            className="object-contain"
          />
        </div>
      )}
      {showText && (
          <span className="text-2xl font-bold" style={{ fill: 'hsl(var(--foreground))' }}>{siteName}</span>
      )}
    </div>
  );
}

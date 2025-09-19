

"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { SiteSettings } from '@/lib/types';
import { defaultSiteSettings } from '@/lib/data';

interface JomlaProLogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export function JomlaProLogo({ className, ...props }: JomlaProLogoProps) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [logoIconUrl, setLogoIconUrl] = useState<string | null>(null);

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
            const parsedSettings: SiteSettings = JSON.parse(storedSettingsRaw);
            setSettings(parsedSettings);
        } catch(e) {
            console.error("Failed to parse site settings", e);
            setSettings(defaultSiteSettings);
        }
    } else {
      setSettings(defaultSiteSettings);
    }
  }, []);

  // Return null or a skeleton loader until settings are loaded on the client
  if (!settings || !logoIconUrl) {
    return null;
  }
  
  const { siteName, logoDisplay } = settings;

  const showIcon = logoDisplay === 'icon-and-text' || logoDisplay === 'icon-only';
  const showText = logoDisplay === 'icon-and-text' || logoDisplay === 'text-only';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showIcon && (
        <div className="relative h-8 w-8">
          <Image
            src={logoIconUrl}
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


"use client";

import { useEffect, useState } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Favicon() {
  const [faviconUrl, setFaviconUrl] = useState<string | null>(null);

  useEffect(() => {
    // Attempt to find the favicon from the JSON data.
    const faviconImage = PlaceHolderImages.find(img => img.id === 'favicon');
    
    if (faviconImage) {
      setFaviconUrl(faviconImage.imageUrl);
    }
  }, []);

  useEffect(() => {
    if (faviconUrl) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
      if (!link) {
        link = document.createElement('link');
        link.type = 'image/x-icon';
        link.rel = 'shortcut icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = faviconUrl;
    }
  }, [faviconUrl]);

  return null;
}

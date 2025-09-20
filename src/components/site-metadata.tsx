
"use client";

import { useEffect } from 'react';
import { defaultSiteSettings } from '@/lib/data';

export function SiteMetadata() {
  useEffect(() => {
    const storedSettingsRaw = localStorage.getItem("siteSettings");
    let siteTitle = defaultSiteSettings.siteTitle;
    if (storedSettingsRaw) {
      try {
        const storedSettings = JSON.parse(storedSettingsRaw);
        if (storedSettings.siteTitle) {
            siteTitle = storedSettings.siteTitle;
        }
      } catch (e) {
        console.error("Failed to parse site settings from localStorage", e);
      }
    }
    document.title = siteTitle;
  }, []);

  return null;
}

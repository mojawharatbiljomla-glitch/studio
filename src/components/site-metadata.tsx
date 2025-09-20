
"use client";

import { useEffect } from 'react';
import { defaultSiteSettings } from '@/lib/data';

export function SiteMetadata() {
  useEffect(() => {
    const storedSettingsRaw = localStorage.getItem("siteSettings");
    let siteName = defaultSiteSettings.siteName;
    if (storedSettingsRaw) {
      try {
        const storedSettings = JSON.parse(storedSettingsRaw);
        if (storedSettings.siteName) {
            siteName = storedSettings.siteName;
        }
      } catch (e) {
        console.error("Failed to parse site settings from localStorage", e);
      }
    }
    document.title = siteName;
  }, []);

  return null;
}

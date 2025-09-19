
"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { defaultTheme } from '@/lib/data';
import type { ThemeSettings } from '@/lib/types';


export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedThemeRaw = localStorage.getItem("siteTheme");
    let themeToApply: ThemeSettings = defaultTheme;

    if (storedThemeRaw) {
      try {
        const parsedTheme = JSON.parse(storedThemeRaw);
        // Deep merge to ensure all properties from default settings are present
        themeToApply = {
          ...defaultTheme,
          ...parsedTheme,
          colors: {
            ...defaultTheme.colors,
            ...(parsedTheme.colors || {})
          },
          fonts: {
            ...defaultTheme.fonts,
            ...(parsedTheme.fonts || {})
          }
        };
      } catch (e) {
        console.error("Failed to parse theme from localStorage", e);
      }
    }
    
    applyTheme(themeToApply);

  }, []);

  const applyTheme = (data: ThemeSettings) => {
    const root = document.documentElement;
    const style = document.getElementById('dynamic-theme-style') || document.createElement('style');
    style.id = 'dynamic-theme-style';

    let cssText = ':root {';
    if (data.colors) {
      Object.entries(data.colors).forEach(([key, value]) => {
          const cssVarName = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
          if (value && value.h && value.s && value.l) {
              cssText += `${cssVarName}: ${value.h} ${value.s} ${value.l};`;
          }
      });
    }

    // Add fonts
    if (data.fonts) {
        cssText += `--font-body: "${data.fonts.body}", sans-serif;`;
        cssText += `--font-headline: "${data.fonts.headline}", sans-serif;`;
    }
    
    cssText += '}';
    style.innerHTML = cssText;
    document.head.appendChild(style);
  };


  return <>{children}</>;
};

    


"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeColor = {
  h: string;
  s: string;
  l: string;
};

const defaultTheme: Record<string, ThemeColor> = {
  background: { h: "210", s: "40%", l: "98%" },
  foreground: { h: "215", s: "28%", l: "17%" },
  primary: { h: "142.1", s: "76.2%", l: "36.3%" },
  accent: { h: "45", s: "93%", l: "47%" },
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedTheme = localStorage.getItem("siteTheme");
    if (storedTheme) {
      try {
        const parsedTheme = JSON.parse(storedTheme);
        const root = document.documentElement;
        Object.entries(parsedTheme).forEach(([key, value]: [string, any]) => {
          root.style.setProperty(`--${key}`, `${value.h} ${value.s} ${value.l}`);
        });
      } catch (e) {
        console.error("Failed to apply theme from localStorage", e);
      }
    }
  }, []);

  return <>{children}</>;
};

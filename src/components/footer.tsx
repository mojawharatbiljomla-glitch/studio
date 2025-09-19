

"use client";

import React, { useState, useEffect } from 'react';
import Link from "next/link";
import { JomlaProLogo } from "./jomla-pro-logo";
import { Button } from "./ui/button";
import type { LinkSettings, SiteSettings } from '@/lib/types';
import { defaultLinkSettings, defaultSiteSettings } from '@/lib/data';

export function Footer() {
  const [linkSettings, setLinkSettings] = useState<LinkSettings>(defaultLinkSettings);
  const [siteName, setSiteName] = useState<string>(defaultSiteSettings.siteName);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    const storedLinkSettings = localStorage.getItem('linkSettings');
    if (storedLinkSettings) {
      try {
        const parsed = JSON.parse(storedLinkSettings);
        setLinkSettings(prev => ({
          ...defaultLinkSettings, 
          ...prev, 
          ...parsed,
          footerLinks: parsed.footerLinks || [],
          socialLinks: parsed.socialLinks || []
        }));
      } catch (e) {
        console.error("Failed to parse linkSettings from localStorage", e);
      }
    }
    const storedSiteSettings = localStorage.getItem('siteSettings');
     if (storedSiteSettings) {
        try {
            const parsedSettings: SiteSettings = JSON.parse(storedSiteSettings);
            if (parsedSettings.siteName) {
                setSiteName(parsedSettings.siteName);
            }
        } catch (e) {
            console.error("Failed to parse site settings from localStorage", e);
        }
    }
  }, []);
  
  const { footerLinks, socialLinks } = linkSettings;

  return (
    <footer className="border-t bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              {isClient ? <JomlaProLogo className="h-10 w-auto" /> : <div style={{height: '40px'}} />}
            </Link>
            <p className="text-sm text-muted-foreground mt-4">
              منصة التجارة بالجملة الرائدة في المغرب.
            </p>
          </div>
          {isClient && footerLinks && footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links && section.links.map((link) => (
                  <li key={link.label}>
                    <Button variant="link" asChild className="p-0 h-auto font-normal text-muted-foreground hover:text-primary">
                      <Link href={link.href}>{link.label}</Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
           <div>
              <h3 className="font-bold mb-4">تواصل معنا</h3>
              <div className="flex gap-4">
                {isClient && socialLinks && socialLinks.map((social) => (
                  <Button key={social.id} variant="ghost" size="icon" asChild>
                      <Link href={social.href} target="_blank" rel="noopener noreferrer">
                          <div
                              className="h-6 w-6"
                              dangerouslySetInnerHTML={{ __html: social.icon }}
                          />
                          <span className="sr-only">{social.name}</span>
                      </Link>
                  </Button>
                ))}
              </div>
            </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {isClient ? siteName : defaultSiteSettings.siteName}. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <Button variant="link" asChild className="p-0 h-auto font-normal">
              <Link href="#">سياسة الخصوصية</Link>
            </Button>
             <Button variant="link" asChild className="p-0 h-auto font-normal">
              <Link href="#">شروط الخدمة</Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}

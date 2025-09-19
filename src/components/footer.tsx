
"use client";

import React, { useState, useEffect } from 'react';
import Link from "next/link";
import { JomlaProLogo } from "./jomla-pro-logo";
import { Button } from "./ui/button";
import type { LinkSettings } from '@/lib/types';
import { defaultLinkSettings } from '@/lib/data';

const socialIcons = {
    facebook: (props: any) => (
      <svg {...props} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.32 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C18.34 21.21 22 17.06 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
      </svg>
    ),
    instagram: (props: any) => (
      <svg {...props} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
    telegram: (props: any) => (
      <svg {...props} fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.17.91-.494 1.208-.822 1.23-.696.047-1.225-.46-1.89-1.056-1.017-.9-1.59-1.449-2.573-2.345-.994-.905-.275-1.4.183-1.85.128-.12.282-.276.436-.42zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.94 7.11l-1.45 6.54c-.14.65-.54.81-1.07.5l-2.93-2.15-1.42 1.37c-.16.16-.29.28-.56.28l.21-3 4.54-4.14c.2-.18-.04-.28-.3-.12z" />
      </svg>
    ),
     whatsapp: (props: any) => (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
      </svg>
    ),
  };


export function Footer() {
  const [settings, setSettings] = useState<LinkSettings>(defaultLinkSettings);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    const storedSettings = localStorage.getItem('linkSettings');
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings);
        setSettings(prev => ({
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
  }, []);
  
  const { footerLinks, socialLinks } = settings;

  return (
    <footer className="border-t bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <JomlaProLogo className="h-10 w-auto" />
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
                {isClient && socialLinks && socialLinks.map((social) => {
                    const Icon = socialIcons[social.name as keyof typeof socialIcons];
                    return(
                        <Button key={social.name} variant="ghost" size="icon" asChild>
                            <Link href={social.href} target="_blank" rel="noopener noreferrer">
                                <Icon className="h-6 w-6" />
                                <span className="sr-only">{social.name}</span>
                            </Link>
                        </Button>
                    )
                })}
              </div>
            </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} JomlaPro. جميع الحقوق محفوظة.</p>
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

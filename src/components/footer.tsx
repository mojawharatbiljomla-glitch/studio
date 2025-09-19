
"use client";

import React, { useState, useEffect } from 'react';
import Link from "next/link";
import { JomlaProLogo } from "./jomla-pro-logo";
import { Button } from "./ui/button";
import type { LinkSettings } from '@/lib/types';
import { defaultLinkSettings } from '@/lib/data';
import { Facebook, Instagram, Send } from 'lucide-react';

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  telegram: Send,
  whatsapp: (props: any) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
  ),
};


export function Footer() {
  const [settings, setSettings] = useState<LinkSettings>(defaultLinkSettings);
  
  useEffect(() => {
    const storedSettings = localStorage.getItem('linkSettings');
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings);
        // Ensure that the parsed settings are merged with defaults to avoid missing properties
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
          {footerLinks && footerLinks.map((section) => (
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
                {socialLinks && socialLinks.map((social) => {
                    const Icon = socialIcons[social.name];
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

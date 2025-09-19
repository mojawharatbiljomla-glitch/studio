
"use client";

import React, { useState, useEffect } from 'react';
import Link from "next/link";
import { JomlaProLogo } from "./jomla-pro-logo";
import { Button } from "./ui/button";
import type { LinkSettings } from '@/lib/types';
import { defaultLinkSettings } from '@/lib/data';


export function Footer() {
  const [links, setLinks] = useState<LinkSettings['footerLinks']>(defaultLinkSettings.footerLinks);
  
  useEffect(() => {
    const storedSettings = localStorage.getItem('linkSettings');
    if (storedSettings) {
      const parsedSettings: LinkSettings = JSON.parse(storedSettings);
      setLinks(parsedSettings.footerLinks);
    }
  }, []);

  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/">
              <JomlaProLogo className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground">
              منصة التجارة بالجملة الرائدة في المغرب.
            </p>
          </div>
          {links.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Button variant="link" asChild className="p-0 h-auto font-normal text-muted-foreground">
                      <Link href={link.href}>{link.label}</Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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

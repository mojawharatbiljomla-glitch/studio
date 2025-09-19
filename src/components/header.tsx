
"use client";

import React, { useState, useEffect } from 'react';
import Link from "next/link";
import { Search, ShoppingCart, Menu, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { JomlaProLogo } from "./jomla-pro-logo";
import { CartSheet } from "./cart-sheet";
import { useCart } from "@/context/cart-context";
import type { LinkSettings, SiteSettings } from '@/lib/types';
import { defaultLinkSettings, defaultSiteSettings } from '@/lib/data';

export function Header() {
  const { totalItems, isClient } = useCart();
  const [links, setLinks] = useState<LinkSettings['headerLinks']>(defaultLinkSettings.headerLinks);
  const [siteName, setSiteName] = useState<string>(defaultSiteSettings.siteName);

  useEffect(() => {
    const storedLinkSettings = localStorage.getItem('linkSettings');
    if (storedLinkSettings) {
      const parsedSettings: LinkSettings = JSON.parse(storedLinkSettings);
      setLinks(parsedSettings.headerLinks);
    }
    const storedSiteSettings = localStorage.getItem('siteSettings');
    if (storedSiteSettings) {
        const parsedSettings: SiteSettings = JSON.parse(storedSiteSettings);
        if (parsedSettings.siteName) {
            setSiteName(parsedSettings.siteName);
        }
    }
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="flex items-center gap-2">
            <JomlaProLogo siteName={siteName} className="h-10 w-auto" />
          </Link>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-2 py-1 text-lg"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between gap-2 md:justify-center">
          <Link href="/" className="md:hidden">
            <JomlaProLogo siteName={siteName} className="h-8 w-auto" />
          </Link>
          <nav className="hidden md:flex md:gap-4">
            {links.map((link) => (
              <Button key={link.href} variant="link" asChild>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="بحث..." className="pl-9" />
          </div>
          <CartSheet>
            <Button variant="outline" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {isClient && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </CartSheet>
           <Button variant="outline" size="icon" asChild>
              <Link href="/admin/login">
                <UserCircle className="h-5 w-5" />
                 <span className="sr-only">Admin Login</span>
              </Link>
            </Button>
        </div>
      </div>
    </header>
  );
}

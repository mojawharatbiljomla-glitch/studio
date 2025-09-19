
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Package, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import type { HomePageSettings } from '@/lib/types';
import { defaultHomePageSettings } from '@/lib/data';

export default function Home() {
  const [settings, setSettings] = useState<HomePageSettings>(defaultHomePageSettings);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    const storedSettings = localStorage.getItem('homePageSettings');
    if (storedSettings) {
      setSettings(JSON.parse(storedSettings));
    }
  }, []);

  const { hero, benefitsSection, benefits } = settings;
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const featuredProducts = products.slice(0, 4);

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="bg-background">
      <section className="relative w-full h-[70vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="relative container h-full flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl text-primary-foreground/90 drop-shadow-md">
            {hero.subtitle}
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
            <Link href="/products">
              {hero.ctaText}
              <ArrowLeft className="h-5 w-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-20 bg-secondary/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">منتجات مميزة</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">تشكيلة من أفضل منتجاتنا مبيعًا والتي يثق بها عملاؤنا.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="transition-transform hover:scale-105">
              <Link href="/products">
                عرض كل المنتجات
                <ArrowLeft className="h-4 w-4 mr-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{benefitsSection.title}</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">{benefitsSection.subtitle}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-8 bg-card border rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                <div className="flex justify-center items-center h-16 w-16 bg-primary/10 text-primary rounded-full mx-auto mb-6">
                    {index === 0 && <Package className="h-8 w-8" />}
                    {index === 1 && <Truck className="h-8 w-8" />}
                    {index === 2 && <ShieldCheck className="h-8 w-8" />}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{benefit.title}</h3>
                <p className="mt-2 text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

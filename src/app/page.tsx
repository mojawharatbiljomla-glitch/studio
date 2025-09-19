import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Package, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';

const benefits = [
  {
    icon: <Package className="h-8 w-8 text-primary" />,
    title: 'أسعار جملة تنافسية',
    description: 'نقدم أفضل الأسعار في السوق للمشترين بالجملة لزيادة أرباحكم.',
  },
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    title: 'توصيل سريع وموثوق',
    description: 'نضمن توصيل طلباتكم بسرعة وأمان إلى جميع أنحاء المغرب.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'جودة عالية مضمونة',
    description: 'جميع منتجاتنا مختارة بعناية لتلبية أعلى معايير الجودة.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <section className="relative w-full h-[60vh] md:h-[70vh]">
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
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container h-full flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            JomlaPro: تجارتك بالجملة تبدأ من هنا
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
            اكتشف مجموعة واسعة من المنتجات المغربية الأصيلة بأسعار الجملة. جودة عالية، توصيل سريع، ودعم لا مثيل له.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">
              تصفح المنتجات الآن
              <ArrowLeft className="h-5 w-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold">منتجات مميزة</h2>
            <p className="mt-2 text-muted-foreground">تشكيلة من أفضل منتجاتنا مبيعًا.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">
                عرض كل المنتجات
                <ArrowLeft className="h-4 w-4 mr-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold">لماذا تختار JomlaPro؟</h2>
            <p className="mt-2 text-muted-foreground">نحن شريكك المثالي للنجاح في عالم التجارة.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

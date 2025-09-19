
"use client";
import { useEffect, useState } from "react";
import { ProductForm } from "../../product-form";
import { Separator } from "@/components/ui/separator";
import { products as initialProducts } from "@/lib/data";
import type { Product } from "@/lib/types";
import { notFound, useRouter, useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function EditProductPage() {
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const id = params ? (params.id as string) : undefined;
    if (!id) return;
    const storedProducts = localStorage.getItem("jomlaProProducts");
    const allProducts = storedProducts ? JSON.parse(storedProducts) : initialProducts;
    const productToEdit = allProducts.find((p: Product) => p.id === id);
    
    if (productToEdit) {
      setProduct(productToEdit);
    } else {
       // If product not found, it's a 404
       notFound();
    }
    setLoading(false);
  }, [params]);

  if (loading) {
     return (
      <div className="container mx-auto py-10">
         <div className="space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
          <Separator className="my-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!product) {
    // This will be handled by notFound() in useEffect, but as a fallback
    return notFound();
  }

  return (
    <div className="container mx-auto py-10">
      <div className="space-y-0.5 mb-6">
        <h2 className="text-2xl font-bold tracking-tight">تعديل المنتج</h2>
        <p className="text-muted-foreground">
          تحديث تفاصيل المنتج: {product.name}.
        </p>
      </div>
      <Separator className="mb-8" />
      <ProductForm product={product} />
    </div>
  );
}

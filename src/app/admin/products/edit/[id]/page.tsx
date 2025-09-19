"use client"
import { ProductForm } from "../../product-form";
import { Separator } from "@/components/ui/separator"
import { products } from "@/lib/data"
import { notFound } from "next/navigation"

export default function EditProductPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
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
  )
}

import { ProductForm } from "../product-form";
import { Separator } from "@/components/ui/separator"


export default function NewProductPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="space-y-0.5 mb-6">
        <h2 className="text-2xl font-bold tracking-tight">إضافة منتج جديد</h2>
        <p className="text-muted-foreground">
          املأ النموذج أدناه لإضافة منتج جديد إلى متجرك.
        </p>
      </div>
      <Separator className="mb-8" />
      <ProductForm />
    </div>
  )
}

export const dynamic = 'force-dynamic';

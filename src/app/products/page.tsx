import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export default function ProductsPage() {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="container py-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">كتالوج المنتجات</h1>
          <p className="text-muted-foreground">تصفح جميع منتجاتنا المتاحة للبيع بالجملة.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Select dir="rtl">
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="ترتيب حسب" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">الأكثر شهرة</SelectItem>
              <SelectItem value="price-asc">السعر: من الأقل إلى الأعلى</SelectItem>
              <SelectItem value="price-desc">السعر: من الأعلى إلى الأقل</SelectItem>
              <SelectItem value="newest">الأحدث</SelectItem>
            </SelectContent>
          </Select>
          <Select dir="rtl">
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="تصنيف" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">الكل</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

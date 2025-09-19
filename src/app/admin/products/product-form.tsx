
"use client"

import * as React from "react"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { toast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import type { Product, ProductImage } from "@/lib/types"
import { products as initialProducts } from "@/lib/data"
import { useRouter } from "next/navigation"
import { Loader2, Upload, X } from "lucide-react"
import Image from "next/image"

const imageSchema = z.object({
  id: z.string(),
  url: z.string().url("يجب أن يكون رابطًا صحيحًا"),
  alt: z.string().min(1, "النص البديل مطلوب"),
  hint: z.string().optional(),
});

const productFormSchema = z.object({
  name: z.string().min(3, "اسم المنتج يجب أن يكون 3 أحرف على الأقل."),
  description: z.string().min(10, "الوصف القصير يجب أن يكون 10 أحرف على الأقل."),
  longDescription: z.string().min(20, "الوصف الطويل يجب أن يكون 20 حرفًا على الأقل."),
  price: z.coerce.number().min(0, "السعر يجب أن يكون رقمًا موجبًا."),
  category: z.string().min(2, "الفئة مطلوبة."),
  sku: z.string().optional(),
  stock: z.coerce.number().min(0, "المخزون يجب أن يكون رقمًا موجبًا."),
  weight: z.coerce.number().min(0, "الوزن يجب أن يكون رقمًا موجبًا.").optional(),
  images: z.array(imageSchema).min(1, "يجب إضافة صورة واحدة على الأقل."),
})

type ProductFormValues = z.infer<typeof productFormSchema>

interface ProductFormProps {
  product?: Product;
}

// Helper function to create a URL-friendly slug
const createSlug = (name: string) => {
  return name
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
};

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const defaultValues: Partial<ProductFormValues> = product ? {
    ...product,
  } : {
    name: "",
    description: "",
    longDescription: "",
    price: 0,
    category: "",
    sku: "",
    stock: 0,
    weight: 0,
    images: [],
  }

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues,
    mode: "onChange",
  })
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "images"
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      for (const file of Array.from(files)) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage: ProductImage = {
            id: `new-${Date.now()}`,
            url: e.target?.result as string, // Data URL
            alt: file.name,
            hint: "custom image",
          };
          append(newImage);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  function onSubmit(data: ProductFormValues) {
    setIsLoading(true);

    try {
      const storedProductsRaw = localStorage.getItem("jomlaProProducts");
      let allProducts: Product[] = storedProductsRaw ? JSON.parse(storedProductsRaw) : initialProducts;

      if (product) {
        // Update existing product
        const productIndex = allProducts.findIndex(p => p.id === product.id);
        if (productIndex !== -1) {
          allProducts[productIndex] = { 
            ...allProducts[productIndex], 
            ...data,
          };
        }
      } else {
        // Create new product
        const newProduct: Product = {
          ...data,
          id: `prod-${Date.now()}`,
          slug: createSlug(data.name),
          rating: Math.floor(Math.random() * 3) + 3, // Mock rating
          reviews: Math.floor(Math.random() * 50), // Mock reviews
          weight: data.weight || 0,
          images: data.images.map(img => ({...img, hint: img.hint || ''}))
        };
        allProducts.unshift(newProduct);
      }
      
      localStorage.setItem("jomlaProProducts", JSON.stringify(allProducts));

      toast({
          title: product ? "تم تحديث المنتج بنجاح!" : "تم إنشاء المنتج بنجاح!",
          description: `تم حفظ بيانات المنتج: ${data.name}.`,
      });
      
      // Navigate to products page and force refresh
      router.push('/admin/products');
      router.refresh();

    } catch (error) {
      console.error("Failed to save product to localStorage", error);
      toast({
        title: "حدث خطأ!",
        description: "لم نتمكن من حفظ المنتج. يرجى المحاولة مرة أخرى.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>تفاصيل المنتج</CardTitle>
                    <CardDescription>املأ التفاصيل الأساسية للمنتج.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>اسم المنتج</FormLabel>
                            <FormControl>
                                <Input placeholder="مثال: زيت الأرجان النقي" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>وصف قصير</FormLabel>
                            <FormControl>
                                <Textarea placeholder="وصف موجز يظهر في بطاقة المنتج" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="longDescription"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>وصف طويل</FormLabel>
                            <FormControl>
                                <Textarea placeholder="وصف مفصل يظهر في صفحة المنتج" rows={5} {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>صور المنتج</CardTitle>
                <CardDescription>أضف صورًا لعرض منتجك.</CardDescription>
              </CardHeader>
              <CardContent>
                 <FormField
                    control={form.control}
                    name="images"
                    render={() => (
                        <FormItem>
                            <FormControl>
                                <>
                                    <Input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleImageUpload}
                                        multiple
                                        accept="image/*"
                                        className="hidden"
                                    />
                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                                        {fields.map((field, index) => (
                                            <div key={field.id} className="relative aspect-square group">
                                                <Image
                                                    src={field.url}
                                                    alt={field.alt}
                                                    fill
                                                    className="object-cover rounded-md border"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="icon"
                                                    className="absolute -top-2 -right-2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                    onClick={() => remove(index)}
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ))}
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="aspect-square flex flex-col items-center justify-center gap-2 text-muted-foreground"
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            <Upload className="h-6 w-6"/>
                                            <span className="text-xs">رفع صورة</span>
                                        </Button>
                                    </div>
                                </>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                    />
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>التنظيم والتسعير</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="price"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>السعر (بالدرهم)</FormLabel>
                            <FormControl>
                                <Input type="number" step="0.01" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>الفئة</FormLabel>
                            <FormControl>
                                <Input placeholder="مثال: مستحضرات تجميل" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="sku"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>SKU (وحدة حفظ المخزون)</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                             <FormDescription>
                                اتركه فارغًا ليتم إنشاؤه تلقائيًا.
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>المخزون</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                     <FormField
                        control={form.control}
                        name="stock"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>كمية المخزون</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>
                إلغاء
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {product ? "حفظ التغييرات" : "إنشاء المنتج"}
            </Button>
        </div>
      </form>
    </Form>
  )
}

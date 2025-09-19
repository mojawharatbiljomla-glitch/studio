"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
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
import type { Product } from "@/lib/types"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

const productFormSchema = z.object({
  name: z.string().min(3, "اسم المنتج يجب أن يكون 3 أحرف على الأقل."),
  description: z.string().min(10, "الوصف القصير يجب أن يكون 10 أحرف على الأقل."),
  longDescription: z.string().min(20, "الوصف الطويل يجب أن يكون 20 حرفًا على الأقل."),
  price: z.coerce.number().min(0, "السعر يجب أن يكون رقمًا موجبًا."),
  category: z.string().min(2, "الفئة مطلوبة."),
  sku: z.string().optional(),
  stock: z.coerce.number().min(0, "المخزون يجب أن يكون رقمًا موجبًا."),
  weight: z.coerce.number().min(0, "الوزن يجب أن يكون رقمًا موجبًا.").optional(),
})

type ProductFormValues = z.infer<typeof productFormSchema>

interface ProductFormProps {
  product?: Product;
}

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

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
  }

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues,
    mode: "onChange",
  })

  function onSubmit(data: ProductFormValues) {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
        toast({
            title: product ? "تم تحديث المنتج بنجاح!" : "تم إنشاء المنتج بنجاح!",
            description: (
                <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                <code className="text-white">{JSON.stringify(data, null, 2)}</code>
                </pre>
            ),
        });
        setIsLoading(false);
        router.push("/admin/products");
    }, 1500);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>{product ? "تعديل المنتج" : "إنشاء منتج جديد"}</CardTitle>
                <CardDescription>املأ التفاصيل أدناه.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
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
                        <FormItem className="md:col-span-2">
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
                        <FormItem className="md:col-span-2">
                        <FormLabel>وصف طويل</FormLabel>
                        <FormControl>
                            <Textarea placeholder="وصف مفصل يظهر في صفحة المنتج" rows={5} {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>السعر (بالدرهم)</FormLabel>
                        <FormControl>
                            <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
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
        
        <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>
                إلغاء
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
              {product ? "حفظ التغييرات" : "إنشاء المنتج"}
            </Button>
        </div>
      </form>
    </Form>
  )
}

"use client"

import { useEffect, useState } from "react"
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
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

const settingsFormSchema = z.object({
  minimumOrderValue: z.coerce
    .number()
    .min(0, "القيمة يجب أن تكون موجبة."),
  googleAnalyticsId: z.string().optional(),
})

type SettingsFormValues = z.infer<typeof settingsFormSchema>

const defaultValues: Partial<SettingsFormValues> = {
  minimumOrderValue: 300,
  googleAnalyticsId: "",
}

export function SettingsForm() {
    const { toast } = useToast()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [isFetching, setIsFetching] = useState(true)

    const form = useForm<SettingsFormValues>({
        resolver: zodResolver(settingsFormSchema),
        defaultValues,
        mode: "onChange",
    })

    useEffect(() => {
        const storedSettings = localStorage.getItem('siteSettings');
        if (storedSettings) {
            try {
                const parsed = JSON.parse(storedSettings)
                form.reset(parsed)
            } catch (error) {
                console.error("Failed to parse settings:", error)
            }
        }
        setIsFetching(false)
    }, [form])


  function onSubmit(data: SettingsFormValues) {
    setIsLoading(true)
    try {
        localStorage.setItem("siteSettings", JSON.stringify(data))
        toast({
            title: "تم حفظ الإعدادات بنجاح!",
            description: "تم تحديث إعدادات موقعك.",
        })
        window.location.reload()
    } catch (error) {
        toast({
            variant: "destructive",
            title: "حدث خطأ!",
            description: "لم نتمكن من حفظ الإعدادات. يرجى المحاولة مرة أخرى.",
        })
    } finally {
        setIsLoading(false)
    }
  }

  if (isFetching) {
      return <div>جاري تحميل الإعدادات...</div>
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>سياسة الطلبات</CardTitle>
                <CardDescription>إدارة قواعد ومتطلبات الطلبات على مستوى الموقع.</CardDescription>
            </CardHeader>
            <CardContent>
                <FormField
                control={form.control}
                name="minimumOrderValue"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>الحد الأدنى لقيمة الطلب (بالدرهم)</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="300" {...field} />
                    </FormControl>
                    <FormDescription>
                        هذا هو الحد الأدنى للمجموع الإجمالي لعربة التسوق الذي يجب الوصول إليه لإتمام عملية الشراء.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>تحليلات جوجل (Google Analytics)</CardTitle>
                <CardDescription>أدخل معرف القياس الخاص بك في Google Analytics (مثال: G-XXXXXXXXXX).</CardDescription>
            </CardHeader>
            <CardContent>
                <FormField
                control={form.control}
                name="googleAnalyticsId"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>معرف القياس</FormLabel>
                    <FormControl>
                        <Input placeholder="G-XXXXXXXXXX" {...field} />
                    </FormControl>
                    <FormDescription>
                        سيؤدي هذا إلى تمكين تتبع تحليلات جوجل على موقعك.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </CardContent>
        </Card>
        
        <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
            حفظ التغييرات
        </Button>
      </form>
    </Form>
  )
}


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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { defaultSiteSettings } from "@/lib/data"
import type { SiteSettings } from "@/lib/types"

const settingsFormSchema = z.object({
  siteName: z.string().min(1, "اسم الموقع مطلوب."),
  siteTitle: z.string().min(1, "عنوان الصفحة مطلوب."),
  logoDisplay: z.enum(['icon-and-text', 'icon-only', 'text-only']),
  minimumOrderValue: z.coerce
    .number()
    .min(0, "القيمة يجب أن تكون موجبة."),
  googleAnalyticsId: z.string().optional(),
  facebookPixelId: z.string().optional(),
  adsenseClientId: z.string().optional(),
})

type SettingsFormValues = z.infer<typeof settingsFormSchema>

export function SettingsForm() {
    const { toast } = useToast()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [isFetching, setIsFetching] = useState(true)

    const form = useForm<SettingsFormValues>({
        resolver: zodResolver(settingsFormSchema),
        defaultValues: defaultSiteSettings,
        mode: "onChange",
    })

    useEffect(() => {
        const storedSettings = localStorage.getItem('siteSettings');
        if (storedSettings) {
            try {
                const parsed: SiteSettings = JSON.parse(storedSettings)
                form.reset({
                  ...defaultSiteSettings,
                  ...parsed
                })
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
                <CardTitle>الهوية العامة للموقع</CardTitle>
                <CardDescription>إدارة اسم الموقع وشعاره وعنوانه في المتصفح.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <FormField
                control={form.control}
                name="siteName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>اسم الموقع</FormLabel>
                    <FormControl>
                        <Input placeholder="JomlaPro" {...field} />
                    </FormControl>
                    <FormDescription>
                        هذا هو الاسم الذي يظهر في الشعار والنصوص داخل الموقع.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="siteTitle"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>عنوان الصفحة (في المتصفح)</FormLabel>
                    <FormControl>
                        <Input placeholder="JomlaPro - تجارتك بالجملة" {...field} />
                    </FormControl>
                    <FormDescription>
                       هذا هو النص الذي يظهر في تبويب المتصفح وأنت تستخدمه الآن.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                  control={form.control}
                  name="logoDisplay"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>عرض الشعار</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="icon-and-text" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              أيقونة ونص
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="icon-only" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              أيقونة فقط
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="text-only" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              نص فقط
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                       <FormDescription>
                        اختر طريقة عرض شعار الموقع في الهيدر والفوتر.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </CardContent>
        </Card>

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
                <CardTitle>التتبع والإعلانات</CardTitle>
                <CardDescription>إدارة أكواد التتبع والخدمات الإعلانية الخارجية.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <FormField
                control={form.control}
                name="googleAnalyticsId"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>معرف قياس Google Analytics</FormLabel>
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
                 <FormField
                control={form.control}
                name="facebookPixelId"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>معرف Facebook Pixel</FormLabel>
                    <FormControl>
                        <Input placeholder="أدخل معرف البيكسل هنا" {...field} />
                    </FormControl>
                    <FormDescription>
                        لتتبع التحويلات من إعلانات فيسبوك.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="adsenseClientId"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>معرف عميل Google AdSense</FormLabel>
                    <FormControl>
                        <Input placeholder="ca-pub-xxxxxxxxxxxxxxxx" {...field} />
                    </FormControl>
                    <FormDescription>
                       لربط موقعك مع جوجل أدسنس وعرض الإعلانات.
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

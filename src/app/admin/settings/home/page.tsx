
"use client";

import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2 } from 'lucide-react';
import type { HomePageSettings } from '@/lib/types';
import { defaultHomePageSettings } from '@/lib/data';
import { useRouter } from 'next/navigation';

const benefitSchema = z.object({
  title: z.string().min(1, "العنوان مطلوب."),
  description: z.string().min(1, "الوصف مطلوب."),
});

const homePageSettingsSchema = z.object({
  hero: z.object({
    title: z.string().min(1, "العنوان الرئيسي مطلوب."),
    subtitle: z.string().min(1, "العنوان الفرعي مطلوب."),
    ctaText: z.string().min(1, "نص الزر مطلوب."),
  }),
  benefitsSection: z.object({
      title: z.string().min(1, "عنوان قسم الميزات مطلوب."),
      subtitle: z.string().min(1, "الوصف مطلوب."),
  }),
  benefits: z.array(benefitSchema).length(3, "يجب أن يكون هناك 3 ميزات بالضبط."),
});

type HomePageSettingsFormValues = z.infer<typeof homePageSettingsSchema>;

export default function HomePageSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const router = useRouter();

  const form = useForm<HomePageSettingsFormValues>({
    resolver: zodResolver(homePageSettingsSchema),
    defaultValues: defaultHomePageSettings,
    mode: "onChange",
  });

  useEffect(() => {
    const storedSettings = localStorage.getItem('homePageSettings');
    if (storedSettings) {
      form.reset(JSON.parse(storedSettings));
    }
    setIsFetching(false);
  }, [form]);

  const { fields } = useFieldArray({
    control: form.control,
    name: "benefits",
  });

  function onSubmit(data: HomePageSettingsFormValues) {
    setIsLoading(true);
    try {
        localStorage.setItem('homePageSettings', JSON.stringify(data));
        toast({
            title: "تم حفظ الإعدادات بنجاح!",
            description: "تم تحديث محتوى الصفحة الرئيسية.",
        });
        // Force a hard navigation to the same page to re-run useEffects
        router.push(router.asPath);
    } catch (error) {
        console.error("Failed to save settings to localStorage", error);
        toast({
            variant: "destructive",
            title: "حدث خطأ!",
            description: "لم نتمكن من حفظ الإعدادات. يرجى المحاولة مرة أخرى.",
        });
    } finally {
        setIsLoading(false);
    }
  }
  
  if (isFetching) {
      return <div>جاري تحميل الإعدادات...</div>
  }

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h3 className="text-lg font-medium">إعدادات الصفحة الرئيسية</h3>
        <p className="text-sm text-muted-foreground">
          قم بتعديل محتوى الأقسام المختلفة في الصفحة الرئيسية.
        </p>
      </div>
      <Separator />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>قسم الهيرو (Hero Section)</CardTitle>
              <CardDescription>تعديل العنوان الرئيسي والعنوان الفرعي وزر الدعوة لاتخاذ إجراء.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="hero.title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>العنوان الرئيسي</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="hero.subtitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>العنوان الفرعي</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="hero.ctaText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نص زر الحث على اتخاذ إجراء</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <Card>
             <CardHeader>
                <CardTitle>قسم الميزات (Why Choose Us)</CardTitle>
                <CardDescription>تعديل عنوان ووصف قسم الميزات.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <FormField
                    control={form.control}
                    name="benefitsSection.title"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>عنوان القسم</FormLabel>
                        <FormControl>
                        <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="benefitsSection.subtitle"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>وصف القسم</FormLabel>
                        <FormControl>
                        <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>الميزات</CardTitle>
              <CardDescription>تعديل عناوين وأوصاف الميزات الثلاث.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {fields.map((field, index) => (
                <div key={field.id} className="space-y-4 rounded-md border p-4">
                   <h4 className="font-medium">الميزة #{index + 1}</h4>
                   <FormField
                    control={form.control}
                    name={`benefits.${index}.title`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>عنوان الميزة</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`benefits.${index}.description`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>وصف الميزة</FormLabel>
                        <FormControl>
                          <Textarea {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
            حفظ التغييرات
          </Button>
        </form>
      </Form>
    </div>
  );
}

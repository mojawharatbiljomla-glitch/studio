
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2 } from "lucide-react";

type ThemeColor = {
  h: string;
  s: string;
  l: string;
};

const defaultTheme: Record<string, ThemeColor> = {
  background: { h: "210", s: "40%", l: "98%" },
  foreground: { h: "215", s: "28%", l: "17%" },
  primary: { h: "142.1", s: "76.2%", l: "36.3%" },
  accent: { h: "45", s: "93%", l: "47%" },
};

const hslSchema = z.object({
  h: z.string().min(1, "Hue is required."),
  s: z.string().min(1, "Saturation is required."),
  l: z.string().min(1, "Lightness is required."),
});

const themeFormSchema = z.object({
  background: hslSchema,
  foreground: hslSchema,
  primary: hslSchema,
  accent: hslSchema,
});

type ThemeFormValues = z.infer<typeof themeFormSchema>;

export default function ThemeSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const { toast } = useToast();

  const form = useForm<ThemeFormValues>({
    resolver: zodResolver(themeFormSchema),
    defaultValues: defaultTheme,
    mode: "onChange",
  });

  useEffect(() => {
    const storedTheme = localStorage.getItem("siteTheme");
    if (storedTheme) {
      try {
        const parsedTheme = JSON.parse(storedTheme);
        form.reset(parsedTheme);
        applyTheme(parsedTheme);
      } catch (e) {
        console.error("Failed to parse theme from localStorage", e);
      }
    }
    setIsFetching(false);
  }, [form]);

  const applyTheme = (data: ThemeFormValues) => {
    const root = document.documentElement;
    Object.entries(data).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, `${value.h} ${value.s} ${value.l}`);
    });
  };

  function onSubmit(data: ThemeFormValues) {
    setIsLoading(true);
    try {
      localStorage.setItem("siteTheme", JSON.stringify(data));
      applyTheme(data);
      toast({
        title: "تم حفظ المظهر بنجاح!",
        description: "تم تحديث ألوان الموقع.",
      });
    } catch (error) {
      console.error("Failed to save theme to localStorage", error);
      toast({
        variant: "destructive",
        title: "حدث خطأ!",
        description: "لم نتمكن من حفظ المظهر. يرجى المحاولة مرة أخرى.",
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const watchedColors = form.watch();

  if (isFetching) {
    return <div>جاري تحميل إعدادات المظهر...</div>;
  }

  const colorFields: (keyof ThemeFormValues)[] = ["background", "foreground", "primary", "accent"];
  const colorLabels: Record<keyof ThemeFormValues, string> = {
    background: "الخلفية (Background)",
    foreground: "النص (Foreground)",
    primary: "اللون الأساسي (Primary)",
    accent: "لون التمييز (Accent)",
  };


  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h3 className="text-lg font-medium">إدارة المظهر</h3>
        <p className="text-sm text-muted-foreground">
          قم بتخصيص لوحة الألوان لموقعك لتتناسب مع علامتك التجارية.
        </p>
      </div>
      <Separator />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>الألوان الأساسية</CardTitle>
              <CardDescription>
                تعديل قيم HSL (Hue, Saturation, Lightness) للألوان الرئيسية.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {colorFields.map((colorName) => (
                <div key={colorName} className="space-y-4 rounded-md border p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{colorLabels[colorName]}</h4>
                    <div 
                      className="h-8 w-16 rounded-md border" 
                      style={{ 
                        backgroundColor: `hsl(${watchedColors[colorName]?.h || 0}, ${watchedColors[colorName]?.s || '0%'}, ${watchedColors[colorName]?.l || '0%'})` 
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <FormField
                      control={form.control}
                      name={`${colorName}.h`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Hue</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`${colorName}.s`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Sat</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`${colorName}.l`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Light</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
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

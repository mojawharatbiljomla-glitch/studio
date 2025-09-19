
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { defaultTheme } from "@/lib/data";
import type { ThemeSettings } from "@/lib/types";

type ThemeColor = {
  h: string;
  s: string;
  l: string;
};

type ThemeValues = {
  colors: Record<string, ThemeColor>;
  fonts: {
    body: string;
    headline: string;
  };
};

const hslSchema = z.object({
  h: z.string().min(1, "Hue is required."),
  s: z.string().min(1, "Saturation is required."),
  l: z.string().min(1, "Lightness is required."),
});

const themeFormSchema = z.object({
  colors: z.object({
    background: hslSchema,
    foreground: hslSchema,
    card: hslSchema,
    cardForeground: hslSchema,
    popover: hslSchema,
    popoverForeground: hslSchema,
    primary: hslSchema,
    primaryForeground: hslSchema,
    secondary: hslSchema,
    secondaryForeground: hslSchema,
    muted: hslSchema,
    mutedForeground: hslSchema,
    accent: hslSchema,
    accentForeground: hslSchema,
    destructive: hslSchema,
    destructiveForeground: hslSchema,
    border: hslSchema,
    input: hslSchema,
    ring: hslSchema,
  }),
  fonts: z.object({
    body: z.string().min(1, "Body font is required."),
    headline: z.string().min(1, "Headline font is required."),
  })
});

type ThemeFormValues = z.infer<typeof themeFormSchema>;

function hslToHex(h: number, s: number, l: number): string {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

function hexToHsl(hex: string): ThemeColor {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16);
        g = parseInt(hex[2] + hex[2], 16);
        b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
        r = parseInt(hex.substring(1, 3), 16);
        g = parseInt(hex.substring(3, 5), 16);
        b = parseInt(hex.substring(5, 7), 16);
    }
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return {
        h: (h * 360).toFixed(1),
        s: `${(s * 100).toFixed(1)}%`,
        l: `${(l * 100).toFixed(1)}%`,
    };
}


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
    const storedThemeRaw = localStorage.getItem("siteTheme");
    let themeToApply: ThemeSettings = defaultTheme;
    if (storedThemeRaw) {
      try {
        const parsedTheme = JSON.parse(storedThemeRaw);
        themeToApply = {
          ...defaultTheme,
          ...parsedTheme,
          colors: { ...defaultTheme.colors, ...(parsedTheme.colors || {}) },
          fonts: { ...defaultTheme.fonts, ...(parsedTheme.fonts || {}) },
        };
        form.reset(themeToApply);
        applyTheme(themeToApply);
      } catch (e) {
        console.error("Failed to parse theme from localStorage", e);
      }
    }
    setIsFetching(false);
  }, [form]);

  const applyTheme = (data: ThemeFormValues) => {
    if (!data.colors || !data.fonts) return;
    
    const root = document.documentElement;
    const style = document.getElementById('dynamic-theme-style') || document.createElement('style');
    style.id = 'dynamic-theme-style';
    
    let cssText = ':root {';
    Object.entries(data.colors || {}).forEach(([key, value]) => {
      const cssVarName = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
       if (value && value.h && value.s && value.l) {
         cssText += `${cssVarName}: ${value.h} ${value.s} ${value.l};`;
       }
    });
    // Add fonts
    if (data.fonts) {
        cssText += `--font-body: "${data.fonts.body}", sans-serif;`;
        cssText += `--font-headline: "${data.fonts.headline}", sans-serif;`;
    }

    cssText += '}';
    
    style.innerHTML = cssText;
    document.head.appendChild(style);
};


  function onSubmit(data: ThemeFormValues) {
    setIsLoading(true);
    try {
      localStorage.setItem("siteTheme", JSON.stringify(data));
      applyTheme(data);
      toast({
        title: "تم حفظ المظهر بنجاح!",
        description: "تم تحديث ألوان وخطوط الموقع.",
      });
      window.location.reload();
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
  
  const watchedColors = form.watch("colors");

  const handleColorPickerChange = (colorName: keyof ThemeFormValues['colors'], hexValue: string) => {
    const hslValue = hexToHsl(hexValue);
    form.setValue(`colors.${colorName}`, hslValue, { shouldDirty: true });
  };


  if (isFetching) {
    return <div>جاري تحميل إعدادات المظهر...</div>;
  }

  const colorFields: (keyof ThemeFormValues['colors'])[] = [
    "background", "foreground", "card", "cardForeground", "popover", "popoverForeground", 
    "primary", "primaryForeground", "secondary", "secondaryForeground", "muted", "mutedForeground",
    "accent", "accentForeground", "destructive", "destructiveForeground", "border", "input", "ring"
  ];
  const colorLabels: Record<string, string> = {
    background: "الخلفية",
    foreground: "النص الأساسي",
    card: "خلفية البطاقة",
    cardForeground: "نص البطاقة",
    popover: "خلفية النافذة المنبثقة",
    popoverForeground: "نص النافذة المنبثقة",
    primary: "اللون الأساسي",
    primaryForeground: "نص اللون الأساسي",
    secondary: "اللون الثانوي",
    secondaryForeground: "نص اللون الثانوي",
    muted: "اللون الخافت",
    mutedForeground: "نص اللون الخافت",
    accent: "لون التمييز",
    accentForeground: "نص لون التمييز",
    destructive: "لون الحذف/الخطأ",
    destructiveForeground: "نص لون الحذف/الخطأ",
    border: "لون الحدود",
    input: "لون حقل الإدخال",
    ring: "لون حلقة التركيز (Ring)",
  };

  const fontFields: (keyof ThemeFormValues['fonts'])[] = ["body", "headline"];
  const fontLabels: Record<keyof ThemeFormValues['fonts'], string> = {
    body: "خط النصوص (Body)",
    headline: "خط العناوين (Headline)"
  }
  const availableFonts = ["Tajawal", "Cairo", "Amiri", "Changa", "El Messiri", "Almarai", "IBM Plex Sans Arabic", "Inter", "Roboto", "Open Sans", "Lato"];


  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h3 className="text-lg font-medium">إدارة المظهر</h3>
        <p className="text-sm text-muted-foreground">
          قم بتخصيص لوحة الألوان والخطوط لموقعك لتتناسب مع علامتك التجارية.
        </p>
      </div>
      <Separator />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>لوحة الألوان</CardTitle>
              <CardDescription>
                تعديل قيم HSL (Hue, Saturation, Lightness) للألوان الرئيسية.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {colorFields.map((colorName) => {
                  const h = parseFloat(watchedColors?.[colorName]?.h || '0');
                  const s = parseFloat(watchedColors?.[colorName]?.s || '0');
                  const l = parseFloat(watchedColors?.[colorName]?.l || '0');
                  const hexValue = (isNaN(h) || isNaN(s) || isNaN(l)) ? '#000000' : hslToHex(h, s, l);

                  return (
                    <div key={colorName} className="space-y-4 rounded-md border p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{colorLabels[colorName]}</h4>
                        <div 
                          className="h-10 w-20 rounded-md border p-1 bg-white" 
                        >
                            <input 
                                type="color"
                                value={hexValue}
                                onChange={(e) => handleColorPickerChange(colorName, e.target.value)}
                                className="w-full h-full cursor-pointer"
                            />
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <FormField
                          control={form.control}
                          name={`colors.${colorName}.h`}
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
                          name={`colors.${colorName}.s`}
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
                          name={`colors.${colorName}.l`}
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
                  );
                })}
            </CardContent>
          </Card>
          
           <Card>
            <CardHeader>
              <CardTitle>الخطوط</CardTitle>
              <CardDescription>
                اختر الخطوط الرئيسية للموقع.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {fontFields.map((fontName) => (
                <FormField
                  key={fontName}
                  control={form.control}
                  name={`fonts.${fontName}`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{fontLabels[fontName]}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر خطًا" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {availableFonts.map(font => (
                            <SelectItem key={font} value={font}>{font}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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

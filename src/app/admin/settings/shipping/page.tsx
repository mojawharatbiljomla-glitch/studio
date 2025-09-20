
"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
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
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, PlusCircle, Trash2 } from 'lucide-react';
import { defaultShippingSettings } from '@/lib/data';
import type { ShippingSettings } from '@/lib/types';

const shippingRuleSchema = z.object({
  from: z.coerce.number().min(0, "القيمة يجب أن تكون موجبة."),
  to: z.coerce.number().min(0, "القيمة يجب أن تكون موجبة."),
  cost: z.coerce.number().min(0, "التكلفة يجب أن تكون موجبة."),
});

const shippingSettingsSchema = z.object({
  freeShippingThreshold: z.coerce.number().min(0, "القيمة يجب أن تكون موجبة."),
  defaultCost: z.coerce.number().min(0, "التكلفة يجب أن تكون موجبة."),
  rules: z.array(shippingRuleSchema),
}).refine(data => {
  for (const rule of data.rules) {
    if (rule.from >= rule.to) {
      return false;
    }
  }
  return true;
}, {
  message: "قيمة 'من' يجب أن تكون أقل من قيمة 'إلى' في كل قاعدة.",
  path: ["rules"],
});

type ShippingSettingsFormValues = z.infer<typeof shippingSettingsSchema>;

export default function ShippingSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const form = useForm<ShippingSettingsFormValues>({
    resolver: zodResolver(shippingSettingsSchema),
    defaultValues: defaultShippingSettings,
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "rules",
  });

  useEffect(() => {
    const storedSettings = localStorage.getItem('shippingSettings');
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings);
        form.reset({ ...defaultShippingSettings, ...parsed });
      } catch (e) {
        console.error("Failed to parse shipping settings:", e);
      }
    }
    setIsFetching(false);
  }, [form]);

  function onSubmit(data: ShippingSettingsFormValues) {
    setIsLoading(true);
    try {
        localStorage.setItem('shippingSettings', JSON.stringify(data));
        toast({
            title: "تم حفظ الإعدادات بنجاح!",
            description: "تم تحديث إعدادات الشحن لموقعك.",
        });
        window.location.reload();
    } catch (error) {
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
    return <div>جاري تحميل إعدادات الشحن...</div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h3 className="text-lg font-medium">إعدادات الشحن</h3>
        <p className="text-sm text-muted-foreground">
          قم بإدارة قواعد وتكاليف الشحن لمتجرك.
        </p>
      </div>
      <Separator />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>القواعد العامة</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="freeShippingThreshold"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>حد الشحن المجاني (بالدرهم)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="3000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="defaultCost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تكلفة الشحن الافتراضية (بالدرهم)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="45" {...field} />
                    </FormControl>
                     <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>قواعد الشحن المتدرجة</CardTitle>
              <CardDescription>
                أضف قواعد لتكاليف شحن مختلفة بناءً على إجمالي قيمة السلة. يتم تطبيق أول قاعدة متطابقة.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {fields.map((field, index) => (
                 <div key={field.id} className="flex items-end gap-2 p-4 border rounded-md">
                   <FormField
                    control={form.control}
                    name={`rules.${index}.from`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>من (د.م)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`rules.${index}.to`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>إلى (د.م)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`rules.${index}.cost`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>التكلفة (د.م)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
               <Button type="button" variant="outline" size="sm" onClick={() => append({ from: 0, to: 0, cost: 0 })}>
                  <PlusCircle className="ml-2 h-4 w-4" />
                  إضافة قاعدة
              </Button>
              {form.formState.errors.rules && (
                <p className="text-sm font-medium text-destructive">{form.formState.errors.rules.message}</p>
              )}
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

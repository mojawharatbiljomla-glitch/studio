
"use client";

import { useEffect, useState } from 'react';
import { useForm, useFieldArray, useFormContext } from "react-hook-form";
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
import { Loader2, PlusCircle, X } from 'lucide-react';
import type { LinkSettings } from '@/lib/types';
import { defaultLinkSettings } from '@/lib/data';
import { useRouter } from 'next/navigation';

const navLinkSchema = z.object({
  href: z.string().min(1, "رابط URL مطلوب."),
  label: z.string().min(1, "العنوان مطلوب."),
});

const footerLinkSectionSchema = z.object({
  title: z.string().min(1, "عنوان القسم مطلوب."),
  links: z.array(navLinkSchema),
});

const linkSettingsSchema = z.object({
  headerLinks: z.array(navLinkSchema),
  footerLinks: z.array(footerLinkSectionSchema),
});

type LinkSettingsFormValues = z.infer<typeof linkSettingsSchema>;

export default function LinkSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const router = useRouter();

  const form = useForm<LinkSettingsFormValues>({
    resolver: zodResolver(linkSettingsSchema),
    defaultValues: defaultLinkSettings,
    mode: "onChange",
  });

  useEffect(() => {
    const storedSettings = localStorage.getItem('linkSettings');
    if (storedSettings) {
      form.reset(JSON.parse(storedSettings));
    }
    setIsFetching(false);
  }, [form]);

  const { fields: headerFields, append: appendHeader, remove: removeHeader } = useFieldArray({
    control: form.control,
    name: "headerLinks",
  });
  
  const { fields: footerFields, append: appendFooter, remove: removeFooter } = useFieldArray({
    control: form.control,
    name: "footerLinks",
  });

  function onSubmit(data: LinkSettingsFormValues) {
    setIsLoading(true);
    try {
        localStorage.setItem('linkSettings', JSON.stringify(data));
        toast({
            title: "تم حفظ الإعدادات بنجاح!",
            description: "تم تحديث روابط الموقع.",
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
        <h3 className="text-lg font-medium">إدارة الروابط</h3>
        <p className="text-sm text-muted-foreground">
          قم بتعديل روابط التصفح في الهيدر والفوتر.
        </p>
      </div>
      <Separator />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>روابط القائمة العلوية (Header)</CardTitle>
              <CardDescription>إدارة الروابط التي تظهر في القائمة الرئيسية للموقع.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {headerFields.map((field, index) => (
                <div key={field.id} className="flex items-end gap-4 p-4 border rounded-md">
                   <FormField
                    control={form.control}
                    name={`headerLinks.${index}.label`}
                    render={({ field }) => (
                      <FormItem className="flex-grow">
                        <FormLabel>العنوان</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name={`headerLinks.${index}.href`}
                    render={({ field }) => (
                      <FormItem className="flex-grow">
                        <FormLabel>الرابط (URL)</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="button" variant="destructive" size="icon" onClick={() => removeHeader(index)}>
                      <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
               <Button type="button" variant="outline" size="sm" onClick={() => appendHeader({ label: '', href: '' })}>
                  <PlusCircle className="ml-2 h-4 w-4" />
                  إضافة رابط
              </Button>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle>روابط التذييل (Footer)</CardTitle>
              <CardDescription>إدارة أقسام الروابط التي تظهر في تذييل الموقع.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {footerFields.map((field, sectionIndex) => (
                 <Card key={field.id} className="p-4">
                    <div className="flex justify-between items-center mb-4">
                       <FormField
                          control={form.control}
                          name={`footerLinks.${sectionIndex}.title`}
                          render={({ field }) => (
                            <FormItem className="flex-grow">
                              <FormLabel>عنوان القسم</FormLabel>
                              <FormControl><Input {...field} className="font-bold" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                         <Button type="button" variant="ghost" size="sm" onClick={() => removeFooter(sectionIndex)} className="mr-4">
                            حذف القسم
                         </Button>
                    </div>
                   <FooterLinksArray sectionIndex={sectionIndex} />
                 </Card>
              ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendFooter({ title: 'قسم جديد', links: [] })}>
                  <PlusCircle className="ml-2 h-4 w-4" />
                  إضافة قسم جديد
              </Button>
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


function FooterLinksArray({ sectionIndex }: { sectionIndex: number }) {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `footerLinks.${sectionIndex}.links`,
  });

  return (
    <div className="space-y-4 pl-4 border-r-2">
      {fields.map((field, linkIndex) => (
        <div key={field.id} className="flex items-end gap-4">
          <FormField
            control={control}
            name={`footerLinks.${sectionIndex}.links.${linkIndex}.label`}
            render={({ field }) => (
              <FormItem className="flex-grow">
                <FormLabel>العنوان</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`footerLinks.${sectionIndex}.links.${linkIndex}.href`}
            render={({ field }) => (
              <FormItem className="flex-grow">
                <FormLabel>الرابط (URL)</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="button" variant="destructive" size="icon" onClick={() => remove(linkIndex)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => append({ label: '', href: '' })}>
        <PlusCircle className="ml-2 h-4 w-4" />
        إضافة رابط للقسم
      </Button>
    </div>
  );
}

    

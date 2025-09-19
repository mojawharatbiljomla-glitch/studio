

"use client";

import { useEffect, useState, useRef } from 'react';
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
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
import { Loader2, PlusCircle, X, Upload } from 'lucide-react';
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

const socialLinkSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "الاسم مطلوب."),
  href: z.string().min(1, "رابط URL مطلوب."),
  icon: z.string().min(1, "رمز SVG مطلوب."),
})

const linkSettingsSchema = z.object({
  headerLinks: z.array(navLinkSchema),
  footerLinks: z.array(footerLinkSectionSchema),
  socialLinks: z.array(socialLinkSchema),
});

type LinkSettingsFormValues = z.infer<typeof linkSettingsSchema>;

function FooterLinksArray({ sectionIndex, form }: { sectionIndex: number, form: any }) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `footerLinks.${sectionIndex}.links`
  });

  return (
    <div className="space-y-4 pl-4 border-r-2">
      {fields.map((field, linkIndex) => (
        <div key={field.id} className="flex items-end gap-4">
          <FormField
            control={form.control}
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
            control={form.control}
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

function SocialLinksArray({ form }: { form: any }) {
  const { control, setValue } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks"
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeIconIndex, setActiveIconIndex] = useState<number | null>(null);

  const handleIconUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && activeIconIndex !== null) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const svgContent = e.target?.result as string;
        setValue(`socialLinks.${activeIconIndex}.icon`, svgContent, { shouldDirty: true });
      };
      reader.readAsText(file);
    }
  };

  return (
      <Card>
        <CardHeader>
            <CardTitle>روابط التواصل الاجتماعي</CardTitle>
            <CardDescription>إدارة روابط وأيقونات التواصل الاجتماعي.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleIconUpload}
                accept=".svg"
                className="hidden"
            />
            {fields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-md space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border rounded-md" dangerouslySetInnerHTML={{ __html: field.icon }} />
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                setActiveIconIndex(index);
                                fileInputRef.current?.click();
                            }}
                        >
                            <Upload className="ml-2 h-4 w-4" />
                            تغيير الأيقونة (SVG)
                        </Button>
                    </div>
                     <div className="flex items-end gap-4">
                        <FormField
                            control={control}
                            name={`socialLinks.${index}.name`}
                            render={({ field }) => (
                                <FormItem className="flex-grow">
                                    <FormLabel>الاسم</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={control}
                            name={`socialLinks.${index}.href`}
                            render={({ field }) => (
                                <FormItem className="flex-grow">
                                    <FormLabel>الرابط (URL)</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            ))}
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append({ id: `new-${Date.now()}`, name: '', href: '', icon: '<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" /></svg>' })}
            >
                <PlusCircle className="ml-2 h-4 w-4" />
                إضافة رابط اجتماعي
            </Button>
        </CardContent>
    </Card>
  )
}

export default function LinkSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<LinkSettingsFormValues>({
    resolver: zodResolver(linkSettingsSchema),
    defaultValues: defaultLinkSettings,
    mode: "onChange",
  });
  

  useEffect(() => {
    const storedSettingsRaw = localStorage.getItem('linkSettings');
    if (storedSettingsRaw) {
      try {
        const storedSettings = JSON.parse(storedSettingsRaw);
        // Deep merge to ensure all properties from default settings are present
        const mergedSettings = {
          ...defaultLinkSettings,
          ...storedSettings,
          footerLinks: storedSettings.footerLinks || defaultLinkSettings.footerLinks,
          socialLinks: storedSettings.socialLinks || defaultLinkSettings.socialLinks
        };
        form.reset(mergedSettings);
      } catch (e) {
        console.error("Failed to parse link settings from localStorage", e);
        form.reset(defaultLinkSettings);
      }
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
         window.location.reload();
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
          قم بتعديل روابط التصفح في الهيدر والفوتر وروابط التواصل الاجتماعي.
        </p>
      </div>
      <Separator />

      <FormProvider {...form}>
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
                   <FooterLinksArray sectionIndex={sectionIndex} form={form} />
                 </Card>
              ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendFooter({ title: 'قسم جديد', links: [] })}>
                  <PlusCircle className="ml-2 h-4 w-4" />
                  إضافة قسم جديد
              </Button>
            </CardContent>
          </Card>
          
          <SocialLinksArray form={form} />

          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
            حفظ التغييرات
          </Button>
        </form>
      </FormProvider>
    </div>
  );
}

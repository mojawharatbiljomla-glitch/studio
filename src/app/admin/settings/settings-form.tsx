"use client"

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const settingsFormSchema = z.object({
  minimumOrderValue: z.coerce
    .number()
    .min(0, "القيمة يجب أن تكون موجبة."),
})

type SettingsFormValues = z.infer<typeof settingsFormSchema>

// This can be set to a default value or fetched from a database.
const defaultValues: Partial<SettingsFormValues> = {
  minimumOrderValue: 300,
}

export function SettingsForm() {
  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues,
    mode: "onChange",
  })

  function onSubmit(data: SettingsFormValues) {
    toast({
      title: "تم حفظ الإعدادات:",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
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
        
        <Button type="submit">حفظ التغييرات</Button>
      </form>
    </Form>
  )
}

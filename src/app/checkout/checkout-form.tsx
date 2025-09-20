
"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Info, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { requestOrderException, placeOrder, type PlaceOrderInput } from "./actions";
import { useRouter } from "next/navigation";
import type { Order } from "@/lib/types";

const formSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب"),
  address: z.string().min(5, "العنوان مطلوب"),
  city: z.string().min(2, "المدينة مطلوبة"),
  phone: z.string().min(10, "رقم الهاتف مطلوب"),
  paymentMethod: z.enum(["cod", "card"], {
    required_error: "الرجاء اختيار طريقة الدفع",
  }),
});

type CheckoutFormValues = z.infer<typeof formSchema>;


export function CheckoutForm() {
  const { cartItems, cartTotal, totalItems, clearCart, shippingCost, totalWithShipping } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isAiPending, startAiTransition] = useTransition();

  const [exceptionState, setExceptionState] = useState<{
    granted: boolean;
    message: string | null;
    checked: boolean;
  }>({ granted: false, message: null, checked: false });

  const MINIMUM_ORDER_VALUE = 300;
  const isCartBelowMinimum = cartTotal < MINIMUM_ORDER_VALUE;
  const canSubmit = (!isCartBelowMinimum || exceptionState.granted);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      address: "",
      city: "",
      phone: "",
      paymentMethod: "cod",
    },
  });

  function onSubmit(values: CheckoutFormValues) {
    const orderDetails: PlaceOrderInput = {
      customerDetails: values,
      cart: {
        items: cartItems,
        total: cartTotal,
        itemCount: totalItems,
      },
      exceptionGranted: exceptionState.granted
    };
    
    startTransition(async () => {
      const result = await placeOrder(orderDetails);

      if (result.success && result.orderDetails) {
        // The order ID is now generated inside clearCart
        const newOrderId = clearCart(result.orderDetails);
        toast({
          title: "تم تأكيد الطلب!",
          description: result.message,
        });
        form.reset();
        router.push(`/checkout/success?orderId=${newOrderId}`); 
      } else {
        toast({
          variant: "destructive",
          title: "فشل تأكيد الطلب",
          description: result.message,
        });
      }
    });
  }

  function handleRequestException() {
    startAiTransition(async () => {
      const result = await requestOrderException({ orderTotal: cartTotal });
      setExceptionState({
        granted: result.allowException,
        message: result.confirmationMessage,
        checked: true
      });
      toast({
        title: result.allowException ? "تم منح الاستثناء" : "لم يتم منح الاستثناء",
        description: result.confirmationMessage,
        variant: result.allowException ? "default" : "destructive",
      });
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>معلومات الشحن</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>الاسم الكامل</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>العنوان</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="city" render={({ field }) => (
                  <FormItem>
                    <FormLabel>المدينة</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem>
                    <FormLabel>رقم الهاتف</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>طريقة الدفع</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField control={form.control} name="paymentMethod" render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-4">
                        <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:border-primary">
                          <FormControl><RadioGroupItem value="cod" /></FormControl>
                          <FormLabel className="font-normal flex-grow">الدفع عند الاستلام</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:border-primary">
                          <FormControl><RadioGroupItem value="card" disabled /></FormControl>
                          <FormLabel className="font-normal flex-grow text-muted-foreground">بطاقة بنكية (قريباً)</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>ملخص الطلب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex justify-between">
                  <span>المجموع الفرعي ({totalItems} منتجات)</span>
                  <span>{cartTotal.toFixed(2)} د.م.</span>
                </div>
                <div className="flex justify-between">
                    <span>الشحن</span>
                    <span>{shippingCost > 0 ? `${shippingCost.toFixed(2)} د.م.` : 'مجاني'}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-4">
                  <span>المجموع الإجمالي</span>
                  <span>{totalWithShipping.toFixed(2)} د.م.</span>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-4">
                {isCartBelowMinimum && !exceptionState.checked && (
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>الحد الأدنى للطلب</AlertTitle>
                    <AlertDescription>
                      مجموع سلتك أقل من {MINIMUM_ORDER_VALUE} د.م.
                      <Button variant="link" className="p-1 h-auto" onClick={handleRequestException} disabled={isAiPending}>
                        <Sparkles className="h-4 w-4 ml-1" />
                        {isAiPending ? "جاري التحقق..." : "اطلب استثناء"}
                      </Button>
                    </AlertDescription>
                  </Alert>
                )}
                 {exceptionState.message && (
                  <Alert variant={exceptionState.granted ? "default" : "destructive"}>
                    <Info className="h-4 w-4" />
                    <AlertTitle>{exceptionState.granted ? "تمت الموافقة" : "تم الرفض"}</AlertTitle>
                    <AlertDescription>{exceptionState.message}</AlertDescription>
                  </Alert>
                )}
                <Button type="submit" size="lg" className="w-full" disabled={isPending || !canSubmit}>
                  {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : "تأكيد الطلب"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </form>
    </Form>
  );
}

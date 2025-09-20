"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, X, ArrowLeft, Info } from "lucide-react";

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, totalItems, isClient, shippingCost, totalWithShipping } = useCart();
  const MINIMUM_ORDER_VALUE = 300;
  const isCartBelowMinimum = cartTotal < MINIMUM_ORDER_VALUE;

  if (!isClient) {
    return null; // or a loading skeleton
  }

  if (cartItems.length === 0) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">سلة المشتريات فارغة</h1>
        <p className="text-muted-foreground mb-6">لم تقم بإضافة أي منتجات إلى سلتك بعد.</p>
        <Button asChild>
          <Link href="/products">
            <ArrowLeft className="ml-2 h-4 w-4" />
            العودة للتسوق
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">سلة المشتريات</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]"></TableHead>
                    <TableHead>المنتج</TableHead>
                    <TableHead>السعر</TableHead>
                    <TableHead>الكمية</TableHead>
                    <TableHead>المجموع</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cartItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="relative h-16 w-16 rounded-md overflow-hidden">
                          <Image src={item.image.url} alt={item.image.alt} fill className="object-cover" data-ai-hint={item.image.hint} />
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.price.toFixed(2)} د.م.</TableCell>
                      <TableCell>
                        <div className="flex items-center border rounded-md w-fit">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>{(item.price * item.quantity).toFixed(2)} د.م.</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                          <X className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        <div>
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
            <CardFooter className="flex flex-col gap-4">
              {isCartBelowMinimum && (
                <Alert variant="destructive">
                  <Info className="h-4 w-4" />
                  <AlertTitle>تنبيه</AlertTitle>
                  <AlertDescription>
                    الحد الأدنى للطلب هو {MINIMUM_ORDER_VALUE} د.م. لإتمام عملية الشراء.
                  </AlertDescription>
                </Alert>
              )}
              <Button asChild size="lg" className="w-full" disabled={isCartBelowMinimum}>
                <Link href="/checkout">إتمام الدفع</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

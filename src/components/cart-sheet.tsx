"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, ShoppingCart } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

export function CartSheet({ children }: { children: React.ReactNode }) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, isClient, totalItems, shippingCost, totalWithShipping } = useCart();
  const MINIMUM_ORDER_VALUE = 300;
  const isCartBelowMinimum = cartTotal < MINIMUM_ORDER_VALUE;

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>سلة المشتريات ({isClient ? totalItems : 0})</SheetTitle>
        </SheetHeader>
        {isClient && cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow my-4">
              <div className="flex flex-col gap-6 pr-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-20 w-20 rounded-md overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image.url}
                        alt={item.image.alt}
                        fill
                        className="object-cover"
                        data-ai-hint={item.image.hint}
                      />
                    </div>
                    <div className="flex flex-col gap-1 flex-grow">
                      <Link href={`/products/${item.id}`} className="font-semibold hover:underline">
                        {item.name}
                      </Link>
                      <p className="text-sm text-muted-foreground">{item.price} د.م.</p>
                      <div className="flex items-center justify-between mt-2">
                         <div className="flex items-center border rounded-md">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground h-8 w-8" onClick={() => removeFromCart(item.id)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto flex-col gap-4">
              <Separator />
              {isCartBelowMinimum && (
                <div className="text-center text-sm text-destructive p-2 bg-destructive/10 rounded-md">
                  <p>الحد الأدنى للطلب بالجملة هو {MINIMUM_ORDER_VALUE} د.م.</p>
                  <p>الرجاء إضافة المزيد من المنتجات.</p>
                </div>
              )}
               <div className="space-y-2 text-sm">
                 <div className="flex justify-between">
                   <span>المجموع الفرعي</span>
                   <span>{cartTotal.toFixed(2)} د.م.</span>
                 </div>
                 <div className="flex justify-between">
                   <span>الشحن</span>
                   <span>{shippingCost > 0 ? `${shippingCost.toFixed(2)} د.م.` : 'مجاني'}</span>
                 </div>
              </div>
              <div className="flex justify-between items-center font-semibold text-lg">
                <span>الإجمالي</span>
                <span>{totalWithShipping.toFixed(2)} د.م.</span>
              </div>
              <SheetClose asChild>
                <Button asChild size="lg" className="w-full" disabled={isCartBelowMinimum}>
                  <Link href="/checkout">إتمام الدفع</Link>
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/cart">عرض السلة</Link>
                </Button>
              </SheetClose>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">سلة مشترياتك فارغة</h3>
            <p className="text-muted-foreground mt-2">تصفح منتجاتنا وأضف ما يعجبك!</p>
            <SheetClose asChild>
              <Button asChild className="mt-6">
                <Link href="/products">تصفح المنتجات</Link>
              </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

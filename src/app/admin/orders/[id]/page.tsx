
"use client";

import { useEffect, useState } from "react";
import { notFound, useRouter, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User, Phone, MapPin, CreditCard, Box, Hash, Truck } from "lucide-react";
import type { Order } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const statusVariantMap: { [key in Order['status']]: "default" | "secondary" | "destructive" } = {
    'جديد': 'default',
    'مؤكد': 'secondary',
    'مشحون': 'secondary',
    'مكتمل': 'secondary',
    'ملغى': 'destructive',
}

const statusColorMap: { [key in Order['status']]: string } = {
    'جديد': 'bg-blue-100 text-blue-800',
    'مؤكد': 'bg-yellow-100 text-yellow-800',
    'مشحون': 'bg-purple-100 text-purple-800',
    'مكتمل': 'bg-green-100 text-green-800',
    'ملغى': 'bg-red-100 text-red-800',
}

function OrderDetailsSkeleton() {
    return (
        <div className="container mx-auto py-10">
             <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
                <div>
                    <Skeleton className="h-6 w-32 mb-2" />
                    <Skeleton className="h-9 w-48" />
                </div>
                <Skeleton className="h-9 w-24" />
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader><Skeleton className="h-6 w-40" /></CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-16 w-full" />
                            <Skeleton className="h-16 w-full" />
                        </CardContent>
                        <Separator />
                        <CardContent className="p-6 grid gap-4">
                           <Skeleton className="h-5 w-full" />
                           <Skeleton className="h-5 w-full" />
                           <Skeleton className="h-6 w-full mt-4" />
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-8">
                    <Card>
                        <CardHeader><Skeleton className="h-6 w-24" /></CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-5 w-1/2" />
                            <Skeleton className="h-10 w-full" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><Skeleton className="h-6 w-48" /></CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-5 w-1/2" />
                            <Skeleton className="h-5 w-2/3" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}


export default function OrderDetailsPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const id = params.id as string;
    if (!id || typeof window === 'undefined') return;
    
    setLoading(true);
    try {
      const storedOrdersRaw = localStorage.getItem("jomlaProOrders");
      if (storedOrdersRaw) {
          const allOrders: Order[] = JSON.parse(storedOrdersRaw);
          const foundOrder = allOrders.find((o) => o.id === id);
          
          if (foundOrder) {
            setOrder(foundOrder);
          } else {
             // If order not found, it's a 404
             notFound();
          }
      } else {
        notFound();
      }
    } catch (error) {
      console.error("Failed to fetch or parse order from localStorage", error);
      notFound();
    } finally {
      setLoading(false);
    }
  }, [params]);
  
  if (loading) {
    return <OrderDetailsSkeleton />;
  }

  if (!order) {
    // This will be caught by notFound() in useEffect, but serves as a fallback.
    return notFound();
  }

  // Ensure items is an array before mapping. This is a crucial safeguard.
  const orderItems = Array.isArray(order.items) ? order.items : [];
  const { customerDetails, shippingCost } = order;
  const subtotal = order.total - (shippingCost || 0);

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
             <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
                <ArrowRight className="h-5 w-5" />
            </Button>
            <span>العودة للطلبات</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            طلب #{order.id.split('-')[1]}
          </h1>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant={statusVariantMap[order.status]} className={`${statusColorMap[order.status]} hover:${statusColorMap[order.status]} text-base`}>
                {order.status}
            </Badge>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Box className="text-primary"/> ملخص المنتجات</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">المنتج</TableHead>
                                <TableHead>الاسم</TableHead>
                                <TableHead className="text-center">الكمية</TableHead>
                                <TableHead className="text-right">السعر</TableHead>
                                <TableHead className="text-right">المجموع</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orderItems.length > 0 ? (
                                orderItems.map(item => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <div className="relative h-12 w-12 rounded-md overflow-hidden">
                                                <Image src={item.image.url} alt={item.image.alt} fill className="object-cover" data-ai-hint={item.image.hint} />
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Link href={`/products/${item.id}`} className="font-medium hover:underline">{item.name}</Link>
                                        </TableCell>
                                        <TableCell className="text-center">{item.quantity}</TableCell>
                                        <TableCell className="text-right">{item.price.toFixed(2)} د.م.</TableCell>
                                        <TableCell className="text-right font-medium">{(item.price * item.quantity).toFixed(2)} د.م.</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-24">
                                        لا توجد منتجات في هذا الطلب.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                     </Table>
                </CardContent>
                 <Separator />
                <CardContent className="p-6 grid gap-4 text-sm">
                   <div className="flex justify-between">
                        <span className="text-muted-foreground">المجموع الفرعي</span>
                        <span className="font-medium">{subtotal.toFixed(2)} د.م.</span>
                   </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">الشحن</span>
                        <span className="font-medium">{shippingCost > 0 ? `${shippingCost.toFixed(2)} د.م.` : 'مجاني'}</span>
                   </div>
                    <div className="flex justify-between text-base font-bold border-t pt-4">
                        <span>الإجمالي</span>
                        <span>{order.total.toFixed(2)} د.م.</span>
                   </div>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><User className="text-primary"/> العميل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{customerDetails.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{customerDetails.phone}</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                        <div className="flex flex-col">
                            <span>{customerDetails.address}</span>
                            <span>{customerDetails.city}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CreditCard className="text-primary"/> معلومات الدفع والطلب</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                     <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-muted-foreground" />
                        <span>{customerDetails.paymentMethod === 'cod' ? 'الدفع عند الاستلام' : 'بطاقة بنكية'}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{new Date(order.date).toLocaleDateString('ar-MA', { year: 'numeric', month: 'long', day: 'numeric'})}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Hash className="w-4 h-4 text-muted-foreground" />
                        <span>{orderItems.reduce((acc, item) => acc + item.quantity, 0)} منتجات</span>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

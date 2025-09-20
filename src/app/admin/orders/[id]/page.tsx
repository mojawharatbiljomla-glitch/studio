
"use client";

import { useEffect, useState, useTransition } from "react";
import { notFound, useRouter, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User, Phone, MapPin, CreditCard, Box, Hash, Truck, ChevronDown, MoreVertical } from "lucide-react";
import type { Order } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

const statusOptions: Order['status'][] = ['جديد', 'مؤكد', 'مشحون', 'مكتمل', 'ملغى'];

const statusVariantMap: { [key in Order['status']]: "default" | "secondary" | "destructive" } = {
    'جديد': 'default',
    'مؤكد': 'secondary',
    'مشحون': 'secondary',
    'مكتمل': 'secondary',
    'ملغى': 'destructive',
}

const statusColorMap: { [key in Order['status']]: string } = {
    'جديد': 'bg-blue-100 text-blue-800 border-blue-200',
    'مؤكد': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'مشحون': 'bg-purple-100 text-purple-800 border-purple-200',
    'مكتمل': 'bg-green-100 text-green-800 border-green-200',
    'ملغى': 'bg-red-100 text-red-800 border-red-200',
}

function OrderDetailsSkeleton() {
    return (
        <div className="container mx-auto py-10 animate-pulse">
             <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
                <div>
                    <Skeleton className="h-6 w-32 mb-2" />
                    <Skeleton className="h-9 w-48" />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="h-9 w-24" />
                  <Skeleton className="h-9 w-9" />
                </div>
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader><Skeleton className="h-6 w-40" /></CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-24 w-full" />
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
  const [isStatusPending, startStatusTransition] = useTransition();
  const [isDeletePending, startDeleteTransition] = useTransition();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();

  const id = params.id as string;

  const fetchOrder = () => {
    if (!id || typeof window === 'undefined') return;
    setLoading(true);
    try {
      const storedOrdersRaw = localStorage.getItem("jomlaProOrders");
      if (storedOrdersRaw) {
          const allOrders: Order[] = JSON.parse(storedOrdersRaw);
          const foundOrder = allOrders.find((o) => o.id === id);
          if (foundOrder) setOrder(foundOrder); else notFound();
      } else {
        notFound();
      }
    } catch (error) {
      console.error("Failed to fetch order", error);
      notFound();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const updateOrderStatus = (newStatus: Order['status']) => {
    startStatusTransition(() => {
      try {
        const storedOrdersRaw = localStorage.getItem("jomlaProOrders");
        if (storedOrdersRaw) {
          let allOrders: Order[] = JSON.parse(storedOrdersRaw);
          const orderIndex = allOrders.findIndex((o) => o.id === id);
          if (orderIndex !== -1) {
            allOrders[orderIndex].status = newStatus;
            localStorage.setItem("jomlaProOrders", JSON.stringify(allOrders));
            setOrder(allOrders[orderIndex]);
            toast({ title: "تم تحديث حالة الطلب", description: `تم تغيير حالة الطلب إلى "${newStatus}".` });
          }
        }
      } catch (error) {
        toast({ variant: "destructive", title: "خطأ", description: "فشل تحديث حالة الطلب." });
      }
    });
  };

  const deleteOrder = () => {
    startDeleteTransition(() => {
      try {
        const storedOrdersRaw = localStorage.getItem("jomlaProOrders");
        if (storedOrdersRaw) {
          let allOrders: Order[] = JSON.parse(storedOrdersRaw);
          const updatedOrders = allOrders.filter(o => o.id !== id);
          localStorage.setItem("jomlaProOrders", JSON.stringify(updatedOrders));
          toast({ title: "تم حذف الطلب بنجاح" });
          router.push("/admin/orders");
        }
      } catch (error) {
        toast({ variant: "destructive", title: "خطأ", description: "فشل حذف الطلب." });
      }
    });
  };
  
  if (loading) return <OrderDetailsSkeleton />;
  if (!order) return notFound();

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
            طلب #{order.id.substring(0, 8)}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-[150px] justify-between">
                {order.status}
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[150px]" align="end">
              <DropdownMenuLabel>تغيير حالة الطلب</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={order.status} onValueChange={(value) => updateOrderStatus(value as Order['status'])}>
                {statusOptions.map((status) => (
                  <DropdownMenuRadioItem key={status} value={status}>
                    {status}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <MoreVertical className="h-5 w-5" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>إجراءات</DropdownMenuLabel>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                      حذف الطلب
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>هل أنت متأكد؟</AlertDialogTitle>
                      <AlertDialogDescription>
                        هذا الإجراء سيحذف الطلب بشكل دائم. لا يمكن التراجع عنه.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>إلغاء</AlertDialogCancel>
                      <AlertDialogAction onClick={deleteOrder} className="bg-destructive hover:bg-destructive/90">
                        نعم، حذف
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </DropdownMenuContent>
          </DropdownMenu>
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
                                            <div className="relative h-12 w-12 rounded-md overflow-hidden bg-muted">
                                                {item.image?.url && <Image src={item.image.url} alt={item.image.alt} fill className="object-cover" data-ai-hint={item.image.hint} />}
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
                        <span className="font-medium">{customerDetails?.name || 'غير متوفر'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{customerDetails?.phone || 'غير متوفر'}</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                        <div className="flex flex-col">
                            <span>{customerDetails?.address || 'غير متوفر'}</span>
                            <span>{customerDetails?.city || ''}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CreditCard className="text-primary"/> معلومات الطلب</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                     <div className="flex items-center gap-2">
                        <Badge variant={statusVariantMap[order.status]} className={`${statusColorMap[order.status]} hover:${statusColorMap[order.status]}`}>{order.status}</Badge>
                    </div>
                     <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-muted-foreground" />
                        <span>{customerDetails?.paymentMethod === 'cod' ? 'الدفع عند الاستلام' : 'بطاقة بنكية'}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{new Date(order.date).toLocaleString('ar-MA', { dateStyle: 'medium', timeStyle: 'short' })}</span>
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

    
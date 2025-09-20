

"use client";

import { useEffect, useState } from "react";
import { DollarSign, ShoppingCart, Users, Activity, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { SalesChart, CategoryChart } from "./charts";
import type { Order, Product, Customer } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { products as initialProducts, customers as initialCustomers } from "@/lib/data";
import { Skeleton } from "@/components/ui/skeleton";

type DashboardStats = {
  totalRevenue: number;
  totalSales: number;
  newCustomers: number;
  activeOrders: number;
  recentOrders: Order[];
  topProducts: (Product & { quantitySold: number })[];
  recentCustomers: Customer[];
};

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

function DashboardSkeleton() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 animate-pulse">
      <Skeleton className="h-10 w-1/4 mb-4" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-1/2 mb-2" />
              <Skeleton className="h-3 w-2/3" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <Skeleton className="h-6 w-1/4" />
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-5">
           <CardHeader>
            <Skeleton className="h-6 w-1/3 mb-2" />
            <Skeleton className="h-4 w-2/3" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <Skeleton className="h-9 w-9 rounded-full" />
                        <div className="flex-1 space-y-2">
                           <Skeleton className="h-4 w-3/4" />
                           <Skeleton className="h-3 w-1/2" />
                        </div>
                        <Skeleton className="h-5 w-1/4" />
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [liveVisitors, setLiveVisitors] = useState(0);

  useEffect(() => {
    // Simulate live visitor count
    const initialVisitors = Math.floor(Math.random() * 20) + 5;
    setLiveVisitors(initialVisitors);

    const interval = setInterval(() => {
      setLiveVisitors(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // Change between -2 and +2
        const newCount = prev + change;
        return newCount < 3 ? 3 : newCount; // Ensure it doesn't go below 3
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const calculateStats = () => {
      const storedOrdersRaw = localStorage.getItem("jomlaProOrders");
      const storedProductsRaw = localStorage.getItem("jomlaProProducts");

      const orders: Order[] = storedOrdersRaw ? JSON.parse(storedOrdersRaw) : [];
      const products: Product[] = storedProductsRaw ? JSON.parse(storedProductsRaw) : initialProducts;
      
      if (!orders || orders.length === 0) {
        setLoading(false);
        setStats({
          totalRevenue: 0,
          totalSales: 0,
          newCustomers: 0,
          activeOrders: 0,
          recentOrders: [],
          topProducts: [],
          recentCustomers: [],
        });
        return;
      }

      const completedOrders = orders.filter(o => o.status === 'مكتمل');
      
      const totalRevenue = completedOrders.reduce((acc, order) => acc + order.total, 0);
      const totalSales = completedOrders.length;
      
      const customerPhones = new Set(
        orders.filter(o => o.customerDetails).map(o => o.customerDetails!.phone)
      );
      const newCustomers = customerPhones.size;

      const activeOrders = orders.filter(o => o.status === 'جديد' || o.status === 'مؤكد').length;

      const recentOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

      const productSales: { [key: string]: number } = {};
      orders.forEach(order => {
        // Ensure items is an array before calling forEach
        const itemsArray = Array.isArray(order.items) ? order.items : (order.items ? Object.values(order.items) : []);
        itemsArray.forEach(item => {
            if (item && item.id) { // Ensure item and item.id exist
                 productSales[item.id] = (productSales[item.id] || 0) + item.quantity;
            }
        });
      });

      const topProducts = Object.entries(productSales)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([id, quantitySold]) => {
          const product = products.find(p => p.id === id);
          return { ...product, id, name: product?.name || 'منتج محذوف', category: product?.category || 'N/A', images: product?.images || [], price: product?.price || 0, quantitySold };
        }) as (Product & { quantitySold: number })[];

        const recentCustomers = [...orders]
            .filter(order => order.customerDetails) // Ensure customerDetails exists
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .reduce((acc: Customer[], order) => {
                if (order.customerDetails && !acc.some(c => c.phone === order.customerDetails!.phone) && acc.length < 5) {
                    acc.push({
                        id: `CUS-${order.customerDetails.phone}`,
                        name: order.customerDetails.name,
                        email: `${order.customerDetails.phone}@email.com`,
                        phone: order.customerDetails.phone,
                        totalOrders: 1, 
                        totalSpent: order.total,
                        joinDate: new Date(order.date).toLocaleDateString('ar-MA')
                    });
                }
                return acc;
            }, []);

      setStats({
        totalRevenue,
        totalSales,
        newCustomers,
        activeOrders,
        recentOrders,
        topProducts,
        recentCustomers
      });
      setLoading(false);
    };

    // Delay calculation slightly to ensure localStorage is available on client
    setTimeout(calculateStats, 50);
  }, []);

  if (loading || !stats) {
    return <DashboardSkeleton />;
  }

  const statCards = [
    { title: "إجمالي الإيرادات", value: `${stats.totalRevenue.toFixed(2)} د.م.`, icon: <DollarSign className="h-4 w-4 text-muted-foreground" /> },
    { title: "إجمالي المبيعات", value: `+${stats.totalSales}`, icon: <ShoppingCart className="h-4 w-4 text-muted-foreground" /> },
    { title: "العملاء", value: `+${stats.newCustomers}`, icon: <Users className="h-4 w-4 text-muted-foreground" /> },
    { title: "زوار الآن", value: `${liveVisitors}`, icon: <Eye className="h-4 w-4 text-muted-foreground" /> },
  ];

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>أحدث الطلبات</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>العميل</TableHead>
                  <TableHead className="hidden sm:table-cell">الحالة</TableHead>
                  <TableHead className="hidden md:table-cell">التاريخ</TableHead>
                  <TableHead className="text-right">المجموع</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.recentOrders.length > 0 ? stats.recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div className="font-medium">{order.customerDetails?.name || 'عميل غير مسجل'}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {order.customerDetails?.phone}
                      </div>
                    </TableCell>
                     <TableCell className="hidden sm:table-cell">
                        <Link href={`/admin/orders/${order.id}`}>
                            <Badge variant={statusVariantMap[order.status]} className={`${statusColorMap[order.status]} hover:${statusColorMap[order.status]}`}>{order.status}</Badge>
                        </Link>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {new Date(order.date).toLocaleDateString('ar-MA')}
                    </TableCell>
                    <TableCell className="text-right">{order.total.toFixed(2)} د.م.</TableCell>
                  </TableRow>
                )) : (
                    <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                            لا توجد طلبات بعد.
                        </TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>أفضل المنتجات مبيعًا</CardTitle>
            <CardDescription>
              المنتجات الأكثر طلبًا بناءً على بيانات المبيعات.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.topProducts.length > 0 ? stats.topProducts.map((product) => (
                <div key={product.id} className="flex items-center">
                   <Avatar className="h-9 w-9">
                    {product.images && product.images[0] && (
                      <AvatarImage src={product.images[0].url} alt={product.images[0].alt} data-ai-hint={product.images[0].hint}/>
                    )}
                    <AvatarFallback>{product.name ? product.name.charAt(0) : '?'}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium leading-none">
                      {product.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {product.category}
                    </p>
                  </div>
                  <div className="font-medium text-right">
                    <div>{product.price.toFixed(2)} د.م.</div>
                    <div className="text-xs text-muted-foreground">بيع منه {product.quantitySold}</div>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-muted-foreground text-center py-8">لا توجد بيانات مبيعات كافية.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SalesChart />
        </div>
        <div className="lg:col-span-5">
          <CategoryChart />
        </div>
      </div>
    </div>
  );

    
    

    
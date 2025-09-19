import { DollarSign, ShoppingCart, Users, Package, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { SalesChart, CategoryChart } from "./charts";
import { orders, products } from "@/lib/data";
import type { Order } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const statusVariantMap: { [key in Order['status']]: "default" | "secondary" | "destructive" } = {
    'جديد': 'default',
    'مؤكد': 'secondary',
    'مشحون': 'secondary',
    'مكتمل': 'secondary',
    'ملغى': 'destructive',
}

const statusColorMap: { [key in Order['status']]: string } = {
    'جديد': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
    'مؤكد': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
    'مشحون': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
    'مكتمل': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    'ملغى': 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
}

const stats = [
  { title: "إجمالي الإيرادات", value: "1,250,345 د.م.", icon: <DollarSign className="h-4 w-4 text-muted-foreground" />, change: "+20.1% من الشهر الماضي" },
  { title: "إجمالي المبيعات", value: "+12,234", icon: <ShoppingCart className="h-4 w-4 text-muted-foreground" />, change: "+180.1% من الشهر الماضي" },
  { title: "عملاء جدد", value: "+35", icon: <Users className="h-4 w-4 text-muted-foreground" />, change: "+19% من الشهر الماضي" },
  { title: "الطلبات النشطة", value: "5", icon: <Activity className="h-4 w-4 text-muted-foreground" />, change: "2 قيد المعالجة" },
];

const recentOrders = orders.slice(0, 5);
const topProducts = products.sort((a, b) => b.reviews - a.reviews).slice(0, 5);


export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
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
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div className="font-medium">{order.customer}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        زبون جديد
                      </div>
                    </TableCell>
                     <TableCell className="hidden sm:table-cell">
                      <Badge variant={statusVariantMap[order.status]} className={`${statusColorMap[order.status]} hover:${statusColorMap[order.status]}`}>{order.status}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {order.date}
                    </TableCell>
                    <TableCell className="text-right">{order.total.toFixed(2)} د.م.</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>أفضل المنتجات مبيعًا</CardTitle>
            <CardDescription>
              أكثر المنتجات طلبًا هذا الشهر.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product) => (
                <div key={product.id} className="flex items-center">
                   <Avatar className="h-9 w-9">
                    <AvatarImage src={product.images[0].url} alt={product.images[0].alt} data-ai-hint={product.images[0].hint}/>
                    <AvatarFallback>{product.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium leading-none">
                      {product.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {product.category}
                    </p>
                  </div>
                  <div className="font-medium">{product.price.toFixed(2)} د.م.</div>
                </div>
              ))}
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
}

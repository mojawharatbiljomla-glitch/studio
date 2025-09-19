import { DollarSign, ShoppingCart, Users, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SalesChart, CategoryChart } from "./charts";

const stats = [
  { title: "إجمالي الإيرادات", value: "1,250,345 د.م.", icon: <DollarSign className="h-4 w-4 text-muted-foreground" />, change: "+20.1% من الشهر الماضي" },
  { title: "المبيعات", value: "+12,234", icon: <ShoppingCart className="h-4 w-4 text-muted-foreground" />, change: "+180.1% من الشهر الماضي" },
  { title: "طلبات جديدة", value: "+235", icon: <Users className="h-4 w-4 text-muted-foreground" />, change: "+19% من الشهر الماضي" },
  { title: "منتجات في المخزون", value: "543", icon: <Package className="h-4 w-4 text-muted-foreground" />, change: "متوفر" },
];

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <h1 className="text-3xl font-bold">لوحة التحكم</h1>
      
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

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <SalesChart />
        </div>
        <div className="col-span-4 lg:col-span-3">
          <CategoryChart />
        </div>
      </div>
    </div>
  );
}

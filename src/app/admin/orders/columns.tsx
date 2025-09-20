
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem
} from "@/components/ui/dropdown-menu"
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
import { Badge } from "@/components/ui/badge"
import type { Order } from "@/lib/types"
import Link from "next/link"
import React, { useTransition } from "react"
import { useToast } from "@/hooks/use-toast"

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

const statusOptions: Order['status'][] = ['جديد', 'مؤكد', 'مشحون', 'مكتمل', 'ملغى'];

function ActionsCell({ row, refreshData }: { row: any, refreshData: () => void }) {
  const order = row.original as Order;
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const updateStatus = (newStatus: Order['status']) => {
    try {
      const storedOrdersRaw = localStorage.getItem("jomlaProOrders");
      if (storedOrdersRaw) {
        let allOrders: Order[] = JSON.parse(storedOrdersRaw);
        const orderIndex = allOrders.findIndex(o => o.id === order.id);
        if (orderIndex !== -1) {
          allOrders[orderIndex].status = newStatus;
          localStorage.setItem("jomlaProOrders", JSON.stringify(allOrders));
          toast({ title: "تم تحديث حالة الطلب" });
          refreshData(); // Refresh the table data
        }
      }
    } catch (e) {
      toast({ title: "خطأ في تحديث الحالة", variant: 'destructive' });
    }
  };

  const deleteOrder = () => {
    startTransition(() => {
        try {
            const storedOrdersRaw = localStorage.getItem("jomlaProOrders");
            if (storedOrdersRaw) {
                let allOrders: Order[] = JSON.parse(storedOrdersRaw);
                const updatedOrders = allOrders.filter(o => o.id !== order.id);
                localStorage.setItem("jomlaProOrders", JSON.stringify(updatedOrders));
                toast({ title: "تم حذف الطلب بنجاح" });
                refreshData();
            }
        } catch (error) {
            toast({ variant: "destructive", title: "خطأ", description: "فشل حذف الطلب." });
        }
    });
  };

  return (
    <AlertDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">فتح القائمة</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" dir="rtl">
          <DropdownMenuLabel>إجراءات</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => router.push(`/admin/orders/${order.id}`)}>
            عرض تفاصيل الطلب
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>تغيير الحالة</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value={order.status} onValueChange={updateStatus}>
                {statusOptions.map(status => (
                  <DropdownMenuRadioItem key={status} value={status}>
                    {status}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <AlertDialogTrigger asChild>
            <DropdownMenuItem onSelect={e => e.preventDefault()} className="text-destructive focus:text-destructive">
                حذف الطلب
            </DropdownMenuItem>
          </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>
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
  );
}


export const getColumns = (refreshData: () => void): ColumnDef<Order>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "معرف الطلب",
    cell: ({ row }) => {
      const order = row.original;
      return (
        <Button variant="link" asChild className="p-0 h-auto font-mono">
          <Link href={`/admin/orders/${order.id}`}>
            #{order.id.substring(0, 8)}
          </Link>
        </Button>
      )
    }
  },
    {
    accessorKey: "customer",
    header: "العميل",
  },
  {
    accessorKey: "date",
    header: "التاريخ",
     cell: ({ row }) => {
      const date = new Date(row.getValue("date"));
      const formatted = date.toLocaleDateString("ar-MA", {
        year: 'numeric', month: 'short', day: 'numeric'
      });
      return <span>{formatted}</span>;
    },
  },
    {
    accessorKey: "total",
    header: "المجموع",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("total"))
      const formatted = new Intl.NumberFormat("ar-MA", {
        style: "currency",
        currency: "MAD",
      }).format(amount)
 
      return <div className="font-medium">{formatted}</div>
    },
  },
    {
    accessorKey: "status",
    header: "الحالة",
    cell: ({ row }) => {
        const status = row.original.status;
        return <Badge variant={statusVariantMap[status]} className={`${statusColorMap[status]} hover:${statusColorMap[status]}`}>{status}</Badge>
    }
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell row={row} refreshData={refreshData} />,
  },
]

"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import type { Order } from "@/lib/types"
import Link from "next/link"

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


export const columns: ColumnDef<Order>[] = [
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
        <Button variant="link" asChild className="p-0 h-auto">
          <Link href={`/admin/orders/${order.id}`}>
            {order.id}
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
    cell: ({ row }) => {
      const order = row.original
 
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">فتح القائمة</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" dir="rtl">
            <DropdownMenuLabel>إجراءات</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href={`/admin/orders/${order.id}`}>عرض تفاصيل الطلب</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>تغيير الحالة</DropdownMenuItem>
            <DropdownMenuItem>طباعة الفاتورة</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

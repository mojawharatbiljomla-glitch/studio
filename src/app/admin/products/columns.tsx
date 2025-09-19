
"use client"

import { ColumnDef } from "@tanstack/react-table"
import Image from "next/image"
import Link from "next/link"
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
import type { Product } from "@/lib/types"
import { DeleteProductDialog } from "./delete-product-dialog"

export const getColumns = (
  refreshData: () => void
): ColumnDef<Product>[] => [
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
    accessorKey: "name",
    header: "المنتج",
    cell: ({ row }) => {
      const product = row.original
      return (
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-12 rounded-md overflow-hidden flex-shrink-0">
             <Image
                src={product.images[0].url}
                alt={product.images[0].alt}
                fill
                className="object-cover"
                data-ai-hint={product.images[0].hint}
              />
          </div>
          <span className="font-medium">{product.name}</span>
        </div>
      )
    }
  },
  {
    accessorKey: "category",
    header: "الفئة",
  },
  {
    accessorKey: "price",
    header: "السعر",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("price"))
      const formatted = new Intl.NumberFormat("ar-MA", {
        style: "currency",
        currency: "MAD",
      }).format(amount)
 
      return <div>{formatted}</div>
    },
  },
    {
    accessorKey: "stock",
    header: "المخزون",
    cell: ({ row }) => {
        const stock = row.original.stock;
        return <Badge variant={stock > 10 ? 'default' : 'destructive'} className={stock > 10 ? 'bg-green-100 text-green-800' : ''}>{stock}</Badge>
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const product = row.original
 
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
              <Link href={`/admin/products/edit/${product.id}`}>تعديل المنتج</Link>
            </DropdownMenuItem>
             <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(product.id)}
            >
              نسخ معرف المنتج
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DeleteProductDialog product={product} onProductDeleted={refreshData}>
              <DropdownMenuItem
                onSelect={(e) => e.preventDefault()}
                className="text-destructive focus:text-destructive focus:bg-destructive/10"
              >
                حذف المنتج
              </DropdownMenuItem>
            </DeleteProductDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

import { orders } from "@/lib/data"
import { columns } from "./columns"
import { DataTable } from "./data-table"

export default function AdminOrdersPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">إدارة الطلبات</h1>
      <DataTable columns={columns} data={orders} />
    </div>
  )
}

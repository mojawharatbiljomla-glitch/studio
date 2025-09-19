
"use client";

import { useEffect, useState, useCallback } from "react";
import { orders as initialOrders } from "@/lib/data";
import type { Order } from "@/lib/types";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(() => {
    const storedOrders = localStorage.getItem("jomlaProOrders");
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      localStorage.setItem("jomlaProOrders", JSON.stringify(initialOrders));
      setOrders(initialOrders);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);
  
  if (loading) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold mb-6">إدارة الطلبات</h1>
        <div className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">إدارة الطلبات</h1>
      <DataTable columns={columns} data={orders} />
    </div>
  );
}

    

"use client";

import { useEffect, useState, useCallback } from "react";
import type { Order } from "@/lib/types";
import { getColumns } from "./columns";
import { DataTable } from "./data-table";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(() => {
    // This function will only run on the client side
    setLoading(true);
    const storedOrders = localStorage.getItem("jomlaProOrders");
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders).sort((a: Order, b: Order) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    } else {
      // If nothing is in localStorage, initialize it with an empty array
      localStorage.setItem("jomlaProOrders", JSON.stringify([]));
      setOrders([]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // We ensure this effect runs only on the client
    fetchOrders();

    // Optional: Add a storage event listener to update orders across tabs
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'jomlaProOrders') {
        fetchOrders();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);

  }, [fetchOrders]);
  
  const columns = getColumns(fetchOrders);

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

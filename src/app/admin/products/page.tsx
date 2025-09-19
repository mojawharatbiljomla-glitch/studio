
"use client";

import { useEffect, useState, useCallback } from "react";
import { products as initialProducts } from "@/lib/data";
import type { Product } from "@/lib/types";
import { getColumns } from "./columns";
import { DataTable } from "./data-table";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(() => {
    const storedProducts = localStorage.getItem("jomlaProProducts");
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      localStorage.setItem("jomlaProProducts", JSON.stringify(initialProducts));
      setProducts(initialProducts);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const columns = getColumns(fetchProducts);

  if (loading) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold mb-6">إدارة المنتجات</h1>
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
      <h1 className="text-3xl font-bold mb-6">إدارة المنتجات</h1>
      <DataTable columns={columns} data={products} />
    </div>
  );
}

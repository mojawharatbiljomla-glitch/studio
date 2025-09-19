
"use client";

import React from "react";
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
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";

interface DeleteProductDialogProps {
  product: Product;
  onProductDeleted: () => void;
  children: React.ReactNode;
}

export function DeleteProductDialog({
  product,
  onProductDeleted,
  children,
}: DeleteProductDialogProps) {
  const { toast } = useToast();

  const handleDelete = () => {
    try {
      const storedProductsRaw = localStorage.getItem("jomlaProProducts");
      if (storedProductsRaw) {
        let allProducts: Product[] = JSON.parse(storedProductsRaw);
        const updatedProducts = allProducts.filter((p) => p.id !== product.id);
        localStorage.setItem(
          "jomlaProProducts",
          JSON.stringify(updatedProducts)
        );
        toast({
          title: "تم حذف المنتج بنجاح",
          description: `تم حذف المنتج: ${product.name}.`,
        });
        onProductDeleted(); // Refresh the product list
      }
    } catch (error) {
      console.error("Failed to delete product from localStorage", error);
      toast({
        title: "حدث خطأ!",
        description: "لم نتمكن من حذف المنتج. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>هل أنت متأكد تمامًا؟</AlertDialogTitle>
          <AlertDialogDescription>
            هذا الإجراء لا يمكن التراجع عنه. سيؤدي هذا إلى حذف المنتج{" "}
            <strong>{product.name}</strong> بشكل دائم من بيانات التطبيق.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>إلغاء</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
          >
            نعم، احذف المنتج
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

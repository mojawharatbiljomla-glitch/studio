
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="container py-12 md:py-24">
      <Card className="max-w-2xl mx-auto text-center">
        <CardHeader className="items-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
          <CardTitle className="text-3xl font-bold">شكرًا لك على طلبك!</CardTitle>
          <CardDescription className="text-muted-foreground text-lg">
            لقد تم استلام طلبك بنجاح.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {orderId && (
            <p className="mb-6">
              رقم طلبك هو: <span className="font-bold text-primary">{orderId}</span>. 
              سنتصل بك قريبًا لتأكيد التفاصيل.
            </p>
          )}
          <Button asChild>
            <Link href="/products">
                <ArrowLeft className="ml-2 h-4 w-4" />
                العودة للتسوق
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

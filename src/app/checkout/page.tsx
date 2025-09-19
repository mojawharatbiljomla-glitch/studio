import { CheckoutForm } from "./checkout-form";

export default function CheckoutPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">إتمام الدفع</h1>
        <p className="text-muted-foreground">أدخل معلوماتك لإكمال طلبك.</p>
      </div>
      <CheckoutForm />
    </div>
  );
}

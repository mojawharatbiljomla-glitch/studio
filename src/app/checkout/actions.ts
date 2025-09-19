
"use server";

import { checkOrderException as checkOrderExceptionFlow } from '@/ai/flows/admin-order-exception';
import type { CheckOrderExceptionInput, CheckOrderExceptionOutput } from '@/ai/flows/admin-order-exception';
import type { CartItem, Order } from '@/lib/types';

// In a real application, you would get this from a database or a configuration file.
const MINIMUM_ORDER_VALUE = 300; 

interface PlaceOrderInput {
  customerDetails: {
    name: string;
    address: string;
    city: string;
    phone: string;
    paymentMethod: "cod" | "card";
  };
  cart: {
    items: CartItem[];
    total: number;
    itemCount: number;
  };
  exceptionGranted: boolean;
}


export async function requestOrderException(input: { orderTotal: number }): Promise<CheckOrderExceptionOutput> {
  // In a real application, you would fetch customer data based on the logged-in user.
  const mockCustomerData: Omit<CheckOrderExceptionInput, 'orderTotal'> = {
    customerId: 'user-123-vip',
    customerOrderHistory: '15 previous orders with an average value of 1200 MAD. Last order was 2 weeks ago.',
    customerAccountStatus: 'VIP',
  };

  const aiInput: CheckOrderExceptionInput = {
    ...input,
    ...mockCustomerData,
  };
  
  try {
    const result = await checkOrderExceptionFlow(aiInput);
    return result;
  } catch (error) {
    console.error("AI flow for order exception failed:", error);
    return {
      allowException: false,
      confirmationMessage: 'حدث خطأ أثناء معالجة طلب الاستثناء. يرجى المحاولة مرة أخرى.',
      reason: 'An unexpected error occurred.',
    };
  }
}


export async function placeOrder(input: PlaceOrderInput): Promise<{ success: boolean; message: string }> {
  const { customerDetails, cart, exceptionGranted } = input;
  
  if (cart.total < MINIMUM_ORDER_VALUE && !exceptionGranted) {
    return { 
      success: false, 
      message: `الحد الأدنى للطلب بالجملة هو ${MINIMUM_ORDER_VALUE} درهم — أضف منتجًا آخر.` 
    };
  }
  
  try {
      const newOrder: Order = {
          id: `ORD${Date.now()}`,
          customer: customerDetails.name,
          date: new Date().toISOString().split('T')[0],
          total: cart.total,
          status: 'جديد',
          items: cart.itemCount,
      };

      // This is where we'd interact with localStorage.
      // But we can't do that on the server.
      // So the logic to save must be client-side.
      // For this simulation, we are passing the responsibility back to the client
      // but in a real app, this is where you'd write to your database.
      // Since we are using local storage, we will just return success.
      // The client will then update its local storage.
      console.log("Placing order (server action):", newOrder);
      
      return { 
          success: true, 
          message: 'تم استلام طلبك بنجاح!' 
      };

  } catch (error) {
      console.error("Order placement failed:", error);
      return {
          success: false,
          message: "حدث خطأ غير متوقع أثناء إنشاء الطلب."
      }
  }
}

    

"use server";

import { checkOrderException as checkOrderExceptionFlow } from '@/ai/flows/admin-order-exception';
import type { CheckOrderExceptionInput, CheckOrderExceptionOutput } from '@/ai/flows/admin-order-exception';
import type { CartItem, Order } from '@/lib/types';

// In a real application, you would get this from a database or a configuration file.
const MINIMUM_ORDER_VALUE = 300; 

export interface PlaceOrderInput {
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


export async function placeOrder(input: PlaceOrderInput): Promise<{ success: boolean; message: string, orderDetails: PlaceOrderInput | null }> {
  const { customerDetails, cart, exceptionGranted } = input;
  
  if (cart.total < MINIMUM_ORDER_VALUE && !exceptionGranted) {
    return { 
      success: false, 
      message: `الحد الأدنى للطلب بالجملة هو ${MINIMUM_ORDER_VALUE} درهم — أضف منتجًا آخر.`,
      orderDetails: null
    };
  }
  
  try {
      // This is where we'd interact with a real database.
      // Since we're simulating with localStorage, we can't do that on the server.
      // We'll return the order details back to the client so it can be saved in localStorage there.
      console.log("Server action 'placeOrder' completed for:", customerDetails.name);
      
      return { 
          success: true, 
          message: 'تم استلام طلبك بنجاح!',
          orderDetails: input
      };

  } catch (error) {
      console.error("Order placement failed:", error);
      return {
          success: false,
          message: "حدث خطأ غير متوقع أثناء إنشاء الطلب.",
          orderDetails: null,
      }
  }
}

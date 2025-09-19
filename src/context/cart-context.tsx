
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import type { CartItem, Product, Order } from '@/lib/types';
import { useToast } from "@/hooks/use-toast"
import { orders as initialOrders } from '@/lib/data';
import type { PlaceOrderInput } from '@/app/checkout/actions';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: (orderDetails?: PlaceOrderInput) => string | undefined;
  cartTotal: number;
  totalItems: number;
  isClient: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    try {
      const storedCart = localStorage.getItem('jomlaProCart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
      
      const storedOrders = localStorage.getItem('jomlaProOrders');
      if (!storedOrders) {
          // Start with an empty array instead of initialOrders
          localStorage.setItem('jomlaProOrders', JSON.stringify([]));
      }

    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
      setCartItems([]);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem('jomlaProCart', JSON.stringify(cartItems));
      } catch (error) {
        console.error("Failed to save cart to localStorage", error);
      }
    }
  }, [cartItems, isClient]);

  const addToCart = (product: Product, quantity: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.images[0]
      };
      return [...prevItems, newItem];
    });
    toast({
      title: "تمت الإضافة إلى السلة",
      description: `${quantity} x ${product.name}`,
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = (orderDetails?: PlaceOrderInput) => {
    let newOrderId: string | undefined = undefined;
    if (orderDetails && typeof window !== 'undefined') {
        const storedOrdersRaw = localStorage.getItem('jomlaProOrders');
        const allOrders: Order[] = storedOrdersRaw ? JSON.parse(storedOrdersRaw) : [];
        
        // Find the highest existing numerical ID
        const maxId = allOrders
          .map(order => parseInt(order.id.replace('ORD', ''), 10))
          .filter(id => !isNaN(id))
          .reduce((max, current) => (current > max ? current : max), 0);

        newOrderId = (maxId + 1).toString();

        const newOrder: Order = {
            id: newOrderId,
            customer: orderDetails.customerDetails.name,
            date: new Date().toISOString().split('T')[0],
            total: orderDetails.cart.total,
            status: 'جديد',
            items: orderDetails.cart.itemCount,
        };

        allOrders.unshift(newOrder);
        localStorage.setItem('jomlaProOrders', JSON.stringify(allOrders));
    }
    setCartItems([]);
    return newOrderId;
  };


  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);
  
  const totalItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    totalItems,
    isClient,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

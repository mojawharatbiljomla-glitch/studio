
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo, useCallback } from 'react';
import type { CartItem, Product, Order, ShippingSettings } from '@/lib/types';
import { useToast } from "@/hooks/use-toast"
import type { PlaceOrderInput } from '@/app/checkout/actions';
import { defaultShippingSettings } from '@/lib/data';

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: (orderDetails?: PlaceOrderInput) => string | undefined;
  cartTotal: number;
  totalItems: number;
  shippingCost: number;
  totalWithShipping: number;
  isClient: boolean;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [shippingSettings, setShippingSettings] = useState<ShippingSettings>(defaultShippingSettings);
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
          localStorage.setItem('jomlaProOrders', JSON.stringify([]));
      }
      
      const storedShippingSettings = localStorage.getItem('shippingSettings');
      if (storedShippingSettings) {
        setShippingSettings(JSON.parse(storedShippingSettings));
      }

    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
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

  const calculateShippingCost = useCallback((total: number): number => {
    if (total >= shippingSettings.freeShippingThreshold) {
        return 0; // Free shipping
    }
    
    const applicableRule = shippingSettings.rules.find(rule => total >= rule.from && total <= rule.to);
    if (applicableRule) {
        return applicableRule.cost;
    }

    return shippingSettings.defaultCost;
  }, [shippingSettings]);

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
        
        const finalShippingCost = calculateShippingCost(orderDetails.cart.total);

        newOrderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

        const newOrder: Order = {
            id: newOrderId,
            customer: orderDetails.customerDetails.name,
            date: new Date().toISOString(),
            total: orderDetails.cart.total + finalShippingCost,
            status: 'جديد',
            items: orderDetails.cart.items,
            customerDetails: orderDetails.customerDetails,
            shippingCost: finalShippingCost,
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

  const shippingCost = useMemo(() => {
    return calculateShippingCost(cartTotal);
  }, [cartTotal, calculateShippingCost]);

  const totalWithShipping = useMemo(() => {
    return cartTotal + shippingCost;
  }, [cartTotal, shippingCost]);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    totalItems,
    shippingCost,
    totalWithShipping,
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

    
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { MenuItem, Order, OrderStatus, MOCK_MENU, UserNotification } from '../types';

interface AppContextType {
  menu: MenuItem[];
  orders: Order[];
  notifications: UserNotification[];
  placeOrder: (customerName: string, items: Array<MenuItem & { quantity: number }>) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus, minutes?: number) => void;
  getDeveloperRevenue: () => number;
  getTotalRevenue: () => number;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [menu] = useState<MenuItem[]>(MOCK_MENU);
  const [orders, setOrders] = useState<Order[]>([]);
  const [notifications, setNotifications] = useState<UserNotification[]>([]);

  // Calculate Developer Revenue (0.1% of total sales)
  const getDeveloperRevenue = useCallback(() => {
    const totalSales = orders.reduce((acc, order) => acc + order.total, 0);
    return totalSales * 0.001;
  }, [orders]);

  const getTotalRevenue = useCallback(() => {
    return orders.reduce((acc, order) => acc + order.total, 0);
  }, [orders]);

  const placeOrder = (customerName: string, items: Array<MenuItem & { quantity: number }>) => {
    const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      customerName,
      items,
      total,
      status: 'pending',
      createdAt: Date.now(),
      notificationSent: false,
    };
    
    setOrders(prev => [newOrder, ...prev]);
    
    // Notify customer immediately
    const notif: UserNotification = {
      id: Math.random().toString(36).substr(2, 9),
      message: `Pedido #${newOrder.id.toUpperCase()} realizado com sucesso! Aguardando confirmação da cozinha.`,
      read: false,
      timestamp: Date.now(),
      type: 'info'
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, minutes?: number) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updatedOrder = { ...order, status };
        
        // Handle Notifications Logic based on requirements
        let message = '';
        if (status === 'preparing' && minutes) {
          updatedOrder.estimatedReadyTime = Date.now() + (minutes * 60000);
          message = `Boas notícias! Seu pedido #${order.id.toUpperCase()} está sendo preparado. Tempo estimado: ${minutes} minutos.`;
        } else if (status === 'ready') {
          message = `Seu pedido #${order.id.toUpperCase()} está PRONTO! Por favor, retire no balcão.`;
        } else if (status === 'completed') {
           message = `Pedido #${order.id.toUpperCase()} entregue. Bom apetite!`;
        }

        if (message) {
           const notif: UserNotification = {
            id: Math.random().toString(36).substr(2, 9),
            message,
            read: false,
            timestamp: Date.now(),
            type: status === 'ready' ? 'success' : 'info'
          };
          setNotifications(prevNotifs => [notif, ...prevNotifs]);
        }

        return updatedOrder;
      }
      return order;
    }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AppContext.Provider value={{ 
      menu, 
      orders, 
      notifications, 
      placeOrder, 
      updateOrderStatus, 
      getDeveloperRevenue, 
      getTotalRevenue,
      markNotificationRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
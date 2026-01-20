import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

import { API_ENDPOINTS } from '../api/config';
import type { Order, Coordinates } from '../types';

import { useApi } from './ApiContext';

interface OrdersContextType {
  orders: Order[];
  loading: boolean;
  pageSize: number;
  selectedOrder: Order | null;
  actionsModalVisible: boolean;
  setPageSize: (size: number) => void;
  setSelectedOrder: (order: Order | null) => void;
  setActionsModalVisible: (visible: boolean) => void;
  setStatus: (id: string, status: string) => Promise<void>;
  getPoint: (orderId: string) => Promise<Coordinates | null>;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export const OrdersProvider = ({ children }: { children: React.ReactNode }) => {
  const { apiInstance } = useApi();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageSize, setPageSize] = useState(10);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [actionsModalVisible, setActionsModalVisible] = useState(false);
  const clientId = '1111111';

  const getOrders = useCallback(async () => {
    try {
      const response = await apiInstance.get(API_ENDPOINTS.ORDERS);
      setOrders(response.data);

      return response.data;
    } catch (error) {
      console.error('Error fetching orders:', error);

      return [];
    }
  }, [apiInstance]);

  const setStatus = useCallback(
    async (id: string, status: string) => {
      try {
        await apiInstance.post(API_ENDPOINTS.SET_ORDER_STATUS(clientId, id, status));
        await getOrders();
      } catch (error) {
        console.error('Error setting status:', error);
      }
    },
    [apiInstance, getOrders, clientId],
  );

  const getPoint = useCallback(
    async (orderId: string): Promise<Coordinates | null> => {
      try {
        const response = await apiInstance.get(API_ENDPOINTS.GET_ROUTE_TRACK(clientId, orderId));
        const data = response.data;

        if (Array.isArray(data.coordinates)) {
          return {
            lng: data.coordinates[0],
            lat: data.coordinates[1],
          };
        }

        return null;
      } catch (error) {
        console.error('Error fetching point:', error);

        return null;
      }
    },
    [apiInstance, clientId],
  );

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      await getOrders();
      setLoading(false);
    };

    loadOrders();

    const interval = setInterval(() => {
      getOrders();
    }, 3000);

    return () => clearInterval(interval);
  }, [getOrders]);

  const value = {
    orders,
    loading,
    pageSize,
    selectedOrder,
    actionsModalVisible,
    setPageSize,
    setSelectedOrder,
    setActionsModalVisible,
    setStatus,
    getPoint,
  };

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
};

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }

  return context;
};

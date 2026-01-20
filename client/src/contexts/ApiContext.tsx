import { AxiosInstance } from 'axios';
import React, { createContext, useContext, useState, useMemo } from 'react';

import { createApiInstance } from '../api/config';

interface ApiContextType {
  apiInstance: AxiosInstance;
  baseUrl: string;
  setBaseUrl: (url: string) => void;
}

interface ApiProviderProps {
  children: React.ReactNode;
  initialBaseUrl?: string;
}

const ApiContext = createContext<ApiContextType | undefined>(undefined);

export const ApiProvider = ({ children, initialBaseUrl = '' }: ApiProviderProps) => {
  const [baseUrl, setBaseUrl] = useState(initialBaseUrl);
  const apiInstance = useMemo(() => createApiInstance(baseUrl), [baseUrl]);

  const value = {
    apiInstance,
    baseUrl,
    setBaseUrl,
  };

  return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
};

export const useApi = () => {
  const context = useContext(ApiContext);
  if (context === undefined) {
    throw new Error('useApi must be used within an ApiProvider');
  }

  return context;
};

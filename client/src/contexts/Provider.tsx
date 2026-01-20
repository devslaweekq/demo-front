import { ConfigProvider, theme } from 'antd';
import React from 'react';

import { ApiProvider } from './ApiContext';
import { MapProvider } from './MapContext';
import { OrdersProvider } from './OrdersContext';

const Provider = (props: any) => {
  const { children } = props;

  React.useEffect(() => {
    console.log('Provider rendered');
  }, []);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 4,
        },
      }}
    >
      <ApiProvider initialBaseUrl={apiBaseUrl}>
        <OrdersProvider>
          <MapProvider>{children}</MapProvider>
        </OrdersProvider>
      </ApiProvider>
    </ConfigProvider>
  );
};
export default Provider;

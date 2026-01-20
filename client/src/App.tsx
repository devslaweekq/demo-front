import { Layout } from 'antd';
import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Home from './components/Home';
import NotFound from './components/NotFound';

const { Content } = Layout;

const App = () => {
  React.useEffect(() => {
    console.log('App rendered');
  }, []);

  return (
    <Layout style={{ height: '100vh', background: '#f0f2f5', display: 'flex', flexDirection: 'column' }}>
      <Content style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Routes>
          <Route path='/' element={<Home />}>
            <Route index element={<Home />} />
          </Route>
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Content>
    </Layout>
  );
};
export default App;

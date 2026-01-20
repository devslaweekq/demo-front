import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import './polyfills';
import Provider from './contexts/Provider';

import './index.css';
import 'antd/dist/reset.css';

const root = createRoot(document.getElementById('root')!);
root.render(
  <BrowserRouter window={window}>
    <Provider>
      <App />
    </Provider>
  </BrowserRouter>,
);

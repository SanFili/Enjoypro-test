import React from 'react';
import { BrowserRouter } from 'react-router-dom';

import { AppRouter } from './AppRouter';

import 'antd/dist/reset.css';

export const App = () => (
  <React.StrictMode>
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </React.StrictMode>
);

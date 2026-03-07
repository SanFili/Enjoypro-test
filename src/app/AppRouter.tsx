import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { LoginPage } from 'src/pages';

export const AppRouter = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
  </Routes>
);

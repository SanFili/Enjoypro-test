import React from 'react';

import { Routes, Route } from 'react-router-dom';

import { LoginPage, NotFoundPage } from 'src/pages';
import { LOGIN_PAGE } from 'src/shared/constants';

export const AppRouter = () => (
  <Routes>
    <Route path={LOGIN_PAGE} element={<LoginPage />} />

    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

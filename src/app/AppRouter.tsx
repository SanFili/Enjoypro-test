import React, { useEffect } from 'react';

import { Routes, Route } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import { LoginPage, NotFoundPage, UsersPage } from 'src/pages';
import { LOGIN_PAGE, USERS_PAGE } from 'src/shared/constants';

export const AppRouter = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate(LOGIN_PAGE);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Routes>
      <Route path={LOGIN_PAGE} element={<LoginPage />} />
      <Route path={USERS_PAGE} element={<UsersPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

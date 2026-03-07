import { useEffect } from 'react';

import { useMutation } from '@tanstack/react-query';
import { notification } from 'antd';
import { useNavigate } from 'react-router-dom';

import { USERS_PAGE, LOGIN_PAGE } from 'src/shared/constants';

import { loginApi } from './api';
import { LoginDataType } from './types';

export const useLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      navigate(USERS_PAGE);
    } else {
      navigate(LOGIN_PAGE);
    }
  }, [navigate]);

  return useMutation<string, Error, LoginDataType>((data) => loginApi(data), {
    onSuccess: (token) => {
      localStorage.setItem('token', token);
      navigate(USERS_PAGE);
    },
    onError: (err) => {
      notification.error({
        message: 'Ошибка',
        description: err.message,
      });
    },
  });
};

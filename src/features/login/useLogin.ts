import { useMutation } from '@tanstack/react-query';
import { notification } from 'antd';
import { useNavigate } from 'react-router-dom';

import { USERS_PAGE } from 'src/shared/constants';

import { loginApi } from './api';
import { LoginDataType } from './types';

export const useLogin = () => {
  const navigate = useNavigate();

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

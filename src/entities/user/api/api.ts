import { api } from 'src/shared/api';

import { UserType } from '../model/types';

export const getUsers = async (): Promise<UserType[]> => {
  const { data } = await api.get('/users');
  return data;
};

export const createUser = async (user: Partial<UserType>) => {
  const { data } = await api.post('/users', user);
  return data;
};

export const updateUser = async (id: string, user: Partial<UserType>) => {
  const { data } = await api.put(`/users/${id}`, user);
  return data;
};

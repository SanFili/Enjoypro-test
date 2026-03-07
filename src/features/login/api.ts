import { LoginDataType } from './types';

export const loginApi = ({ username, password }: LoginDataType) => {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        resolve('fake-token');
      } else {
        reject(new Error('Неверный логин или пароль'));
      }
    }, 2000);
  });
};

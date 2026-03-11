import { useNavigate } from 'react-router-dom';

import { LOGIN_PAGE } from 'src/shared/constants';

export const useLogout = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate(LOGIN_PAGE);
  };

  return { logout };
};

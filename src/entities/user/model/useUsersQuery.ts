import { useQuery } from '@tanstack/react-query';

import { getUsers } from '../api/api';

export const useUsersQuery = () => {
  return useQuery(['users'], getUsers);
};

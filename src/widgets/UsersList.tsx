import React from 'react';

import { List, Spin } from 'antd';

import { UserCard, useUsersQuery } from 'src/entities';

const UsersList: React.FC = () => {
  const { data, isLoading } = useUsersQuery();

  if (isLoading) return <Spin />;

  return (
    <List
      itemLayout="horizontal"
      dataSource={data}
      renderItem={(item) => <UserCard {...item} />}
    />
  );
};

export default UsersList;

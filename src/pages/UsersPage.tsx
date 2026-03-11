import React from 'react';

import { Button, Layout } from 'antd';
import styled from 'styled-components';

import { useLogout } from 'src/features';
import { UsersList } from 'src/widgets';

const Header = styled.div`
  padding: 20px 50px;
  display: flex;
  justify-content: end;
`;

const Content = styled.div`
  padding: 20px 50px;
  height: calc(100vh - 72px);
  overflow-y: scroll;
`;

const UsersPage = () => {
  const { logout } = useLogout();

  return (
    <Layout>
      <Header>
        <Button type="primary" onClick={logout}>
          Выход
        </Button>
      </Header>
      <Content>
        <UsersList />
      </Content>
    </Layout>
  );
};

export default UsersPage;

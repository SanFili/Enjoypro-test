import React from 'react';

import { Button, Result } from 'antd';

import { USERS_PAGE } from 'src/shared/constants';

const NotFoundPage = () => {
  return (
    <Result
      status="404"
      title="404"
      subTitle="Страница не найдена"
      extra={
        <Button type="primary" href={USERS_PAGE}>
          На главную
        </Button>
      }
    />
  );
};

export default NotFoundPage;

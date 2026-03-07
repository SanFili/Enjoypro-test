import React from 'react';

import { Button, Form, Input, Typography } from 'antd';
import styled from 'styled-components';

import { useLogin } from 'src/features';
import { REQUIRED_MESSAGE } from 'src/shared/constants';

const LoginWidget = styled.div`
  width: 360px;
`;

const LoginForm = () => {
  const [form] = Form.useForm();
  const { mutate: onSubmit, isPending } = useLogin();

  return (
    <LoginWidget>
      <Typography.Title level={5}>Авторизация</Typography.Title>
      <Form form={form} onFinish={onSubmit} requiredMark={false}>
        <Form.Item
          name="username"
          rules={[{ required: true, message: REQUIRED_MESSAGE }]}
        >
          <Input placeholder="Логин" />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[{ required: true, message: REQUIRED_MESSAGE }]}
        >
          <Input.Password type="password" placeholder="Пароль" />
        </Form.Item>
        <Button block type="primary" htmlType="submit" loading={isPending}>
          Войти
        </Button>
      </Form>
    </LoginWidget>
  );
};

export default LoginForm;

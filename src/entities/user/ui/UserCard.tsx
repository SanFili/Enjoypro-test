import React from 'react';

import { Avatar, List } from 'antd';
import dayjs from 'dayjs';

import { DATE_FORMAT_DD_MM_YYYY } from 'src/shared/constants';

import { UserType } from '../model/types';

const UserCard = ({ name, avatar, createdAt }: UserType) => (
  <List.Item>
    <List.Item.Meta
      avatar={<Avatar src={avatar} />}
      title={name}
      description={`Зарегистрирован ${dayjs(createdAt).format(DATE_FORMAT_DD_MM_YYYY)}`}
    />
  </List.Item>
);

export default UserCard;

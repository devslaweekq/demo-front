import { HomeOutlined } from '@ant-design/icons';
import { Button, Card, Space, Typography } from 'antd';
import React from 'react';
import { NavLink } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const NotFound = () => {
  React.useEffect(() => {
    console.log('NotFound rendered');
  }, []);

  return (
    <Space
      direction='vertical'
      size='large'
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh',
      }}
    >
      <Card style={{ textAlign: 'center', maxWidth: '600px' }}>
        <Space direction='vertical' size='large'>
          <Title style={{ fontSize: '120px', margin: 0, color: '#1890ff' }}>404</Title>

          <div>
            <Title level={2}>Страница не найдена</Title>
            <Paragraph type='secondary' style={{ fontSize: '16px' }}>
              К сожалению, запрашиваемая страница не существует или была перемещена. Пожалуйста, вернитесь на главную страницу.
            </Paragraph>
          </div>

          <NavLink to='/' style={{ textDecoration: 'none' }}>
            <Button type='primary' size='large' icon={<HomeOutlined />}>
              Вернуться на главную
            </Button>
          </NavLink>

          <Card type='inner' style={{ background: '#f0f2f5' }}>
            <Paragraph type='secondary' style={{ margin: 0 }}>
              💡 Если вы считаете, что это ошибка, пожалуйста, свяжитесь с администратором
            </Paragraph>
          </Card>
        </Space>
      </Card>
    </Space>
  );
};
export default NotFound;

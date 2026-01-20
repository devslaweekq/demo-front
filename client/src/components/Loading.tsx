import { Card, Space, Spin, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const Loading = () => {
  return (
    <Space
      direction='vertical'
      size='large'
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <Card style={{ textAlign: 'center', width: '400px' }}>
        <Space direction='vertical' size='large' align='center'>
          <Spin size='large' />
          <div>
            <Title level={3}>Загрузка данных</Title>
            <Paragraph type='secondary'>Пожалуйста, подождите...</Paragraph>
          </div>
        </Space>
      </Card>
    </Space>
  );
};

export default Loading;

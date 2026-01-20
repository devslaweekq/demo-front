import { Button, Card, Modal, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useCallback, useMemo } from 'react';

import { useMap } from '../contexts/MapContext';
import { useOrders } from '../contexts/OrdersContext';
import { Order, statusButtons } from '../types';

import Loading from './Loading';
import MobileOrderList from './MobileOrderList';
import OrderActionsModal from './OrderActionsModal';

const Home = () => {
  const { orders, loading, pageSize, setPageSize, setStatus, getPoint } = useOrders();
  const { showDialog, openMap, closeMap } = useMap();

  const handleShowMap = useCallback(
    (order: Order) => {
      openMap(order.id, getPoint);
    },
    [openMap, getPoint],
  );

  const handleSetStatus = useCallback(
    (order: Order, status: string) => {
      setStatus(order.id, status);
    },
    [setStatus],
  );

  const columns: ColumnsType<Order> = useMemo(
    () => [
      {
        title: 'ID',
        key: 'id',
        width: '30%',
        render: (_: any, record: Order) => (
          <Space direction='vertical' size='small' style={{ flexDirection: 'row' }}>
            <span style={{ fontSize: '14px' }}>{record.id}</span>
            <Button type='primary' size='small' onClick={() => handleShowMap(record)}>
              Show Map
            </Button>
          </Space>
        ),
      },
      {
        title: 'Статус',
        dataIndex: 'status',
        key: 'status',
        width: '10%',
        align: 'center',
        render: (status: { full: string }) => (
          <Tag className={`status-tag-${status.full}`} style={{ fontSize: '14px', minWidth: '100px', textAlign: 'center' }}>
            {status.full}
          </Tag>
        ),
      },
      {
        title: 'Установить статус',
        key: 'actions',
        width: '60%',
        render: (_: any, record: Order) => (
          <Space size='small'>
            {statusButtons.map(({ status }) => (
              <Button
                key={`${record.id}-${status}`}
                size='small'
                type='default'
                onClick={() => handleSetStatus(record, status)}
                className={`status-btn-${status}`}
              >
                {status}
              </Button>
            ))}
          </Space>
        ),
      },
    ],
    [handleShowMap, handleSetStatus],
  );

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <Card
        className='orders-container'
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
        styles={{ body: { padding: 0, flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' } }}
      >
        <div className='mobile-view'>
          <MobileOrderList />
        </div>
        <div className='desktop-view'>
          <Table
            columns={columns}
            dataSource={orders}
            rowKey={(record) => record.id}
            pagination={{
              pageSize,
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50', '100'],
              showTotal: (total) => `Всего: ${total} заказов`,
              onShowSizeChange: (_, size) => setPageSize(size),
            }}
            bordered
            size='middle'
            scroll={{ y: 'calc(100vh - 120px)', x: 'max-content' }}
          />
        </div>
      </Card>

      <OrderActionsModal />

      <Modal
        title='Карта отслеживания заказа'
        open={showDialog}
        onCancel={closeMap}
        footer={[
          <Button key='close' type='primary' onClick={closeMap}>
            Закрыть
          </Button>,
        ]}
        width='90%'
        style={{ top: 12 }}
        centered
        maskClosable={false}
        styles={{ body: { height: 'calc(90vh - 100px)', padding: '4px' } }}
      >
        <div id='map' style={{ width: '100%', height: '100%', borderRadius: '8px' }}></div>
      </Modal>
    </>
  );
};

export default Home;

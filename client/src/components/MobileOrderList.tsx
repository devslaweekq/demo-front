import { List, Tag } from 'antd';

import { useOrders } from '../contexts/OrdersContext';

const MobileOrderList = () => {
  const { orders, pageSize, setPageSize, setSelectedOrder, setActionsModalVisible } = useOrders();

  return (
    <List
      className='mobile-order-list'
      dataSource={orders}
      pagination={{
        pageSize,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
        showTotal: (total) => `Всего: ${total} заказов`,
        onShowSizeChange: (_, size) => setPageSize(size),
        position: 'bottom',
      }}
      renderItem={(order) => (
        <List.Item
          onClick={() => {
            setSelectedOrder(order);
            setActionsModalVisible(true);
          }}
          className='mobile-order-item'
        >
          <div className='mobile-order-content'>
            <div className='mobile-order-info'>
              <div className='mobile-order-id'>
                <div className='mobile-order-label'>ID заказа</div>
                <div className='mobile-order-value'>{order.id}</div>
              </div>
              <Tag className={`mobile-order-status status-tag-${order.status.full}`}>{order.status.full}</Tag>
            </div>
          </div>
        </List.Item>
      )}
    />
  );
};

export default MobileOrderList;

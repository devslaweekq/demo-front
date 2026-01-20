import { Button, Modal, Space, Tag } from 'antd';

import { useMap } from '../contexts/MapContext';
import { useOrders } from '../contexts/OrdersContext';
import { statusButtons } from '../types';

const OrderActionsModal = () => {
  const { selectedOrder, actionsModalVisible, setActionsModalVisible, setStatus, getPoint } = useOrders();
  const { openMap } = useMap();

  if (!selectedOrder) {
    return null;
  }

  const handleShowMap = () => {
    openMap(selectedOrder.id, getPoint);
    setActionsModalVisible(false);
  };

  const handleSetStatus = (status: string) => {
    setStatus(selectedOrder.id, status);
    setActionsModalVisible(false);
  };

  return (
    <Modal title='Действия с заказом' open={actionsModalVisible} onCancel={() => setActionsModalVisible(false)} footer={null} centered>
      <Space direction='vertical' style={{ width: '100%' }} size='large'>
        <div>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '4px' }}>ID заказа</div>
          <div style={{ fontSize: '14px', fontWeight: 500, wordBreak: 'break-all' }}>{selectedOrder.id}</div>
        </div>
        <div>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '4px' }}>Статус</div>
          <Tag color='blue' style={{ fontSize: '14px' }}>
            {selectedOrder.status.full}
          </Tag>
        </div>
        <div>
          <Button type='primary' block onClick={handleShowMap}>
            Открыть карту
          </Button>
        </div>
        <div>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>Изменить статус</div>
          <Space direction='vertical' style={{ width: '100%' }} size='small'>
            {statusButtons.map(({ status }) => (
              <Button key={`${selectedOrder.id}-${status}`} block onClick={() => handleSetStatus(status)} className={`status-btn-${status}`}>
                {status}
              </Button>
            ))}
          </Space>
        </div>
      </Space>
    </Modal>
  );
};

export default OrderActionsModal;

import React, { useState, useEffect } from 'react';
import { Card, Button, List, Typography, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
const { Title, Paragraph } = Typography;
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/orders');
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchOrders();
  }, []);
  const handleDelete = async (orderId) => {
    try {
      setOrders(prevOrders => prevOrders.filter(order => order.orderId !== orderId));
      const response = await fetch(`http://localhost:8080/api/orders/${orderId}`, {
        method: 'DELETE',
      });
  
      if (response.ok) {
        const responseMessage = await response.text();
        message.success(responseMessage);
      } else {
        throw new Error("Failed to delete order.");
      }
    } catch (error) {
      console.error("Error deleting order:", error);
      message.error("Failed to delete order.");
    
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <Title level={4} style={{ display: 'inline-block' }}>Current Orders</Title>
      <Button
        type="primary"
        onClick={() => navigate('/admin/managemenu')}
        style={{ marginLeft: '20px' }}
      >
        Manage Menu
      </Button>
      {orders.length === 0 ? (
        <Paragraph>No orders found!</Paragraph>
      ) : (
        <List
          grid={{ gutter: 16, column: 1 }}
          dataSource={orders}
          renderItem={(order) => (
            <List.Item>
              <Card
                title={`Order ID: ${order.orderId}`}
                extra={
                  <Button
                    type="primary"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => handleDelete(order.id)}
                  >
                    Done
                  </Button>
                }
                style={{ width: '100%' }}
              >
                <Paragraph><strong>Name: </strong>{order.name}</Paragraph>
                <Paragraph><strong>Total price: </strong>{order.totalPrice}</Paragraph>
                <Paragraph><strong>Payment Method: </strong> {order.paymentMethod}</Paragraph>
                <List
                  header={<strong>Items Ordered</strong>}
                  bordered
                  dataSource={order.items}
                  renderItem={(item) => (
                    <List.Item>
                      <strong>{item.name}</strong> - Rs.{item.price} x {item.quantity}
                    </List.Item>
                  )}
                />
              </Card>
            </List.Item>
          )}
        />
      )}
    </div>
  );
};
export default Orders;

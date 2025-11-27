import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, Button, Form, Input, Radio, Typography,message } from 'antd';
import { QRCodeCanvas } from 'qrcode.react';
const { Title } = Typography;
const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, totalPrice } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [name, setName] = useState('');
  const handlePaymentSuccess = async () => {
    if (!name || !paymentMethod) {
      message.warning('Please fill out all fields!');
      return;
    }
    const orderId = `ORD-${Date.now()}`;
    const order = {
      name,
      orderId,
      totalPrice,
      paymentMethod,
      items: cartItems.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }))
    };
    try {
      const response = await fetch('http://localhost:8080/api/orders/place-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(order),
      });
      if (response.ok) {
        message.success('Payment Successful and Order Stored!');
        navigate('/order-details', {
          state: { cartItems, totalPrice, name, orderId,paymentMethod },
        });
      } else {
        message.error('Error saving order');
      }
    } catch (error) {
      console.error('Error:', error);
      message.error('Error saving order');
    }
  };
  return (
    <div style={{ padding: '20px' }}>
      <Card style={{ maxWidth: 600, margin: 'auto', borderRadius: '8px' }}>
        <Title level={2}>Payment Page</Title>
        <Form layout="vertical">
          <Form.Item label="Name" required>
            <Input
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Item>
          <Form.Item label="Select Payment Method">
            <Radio.Group
              onChange={(e) => setPaymentMethod(e.target.value)}
              value={paymentMethod}
            >
              <Radio value="QR Code">Scan QR Code</Radio>
              <Radio value="cash">Cash Payment</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
        <div style={{ marginTop: '20px' }}>
          <Title level={4}>Total Amount: Rs.{totalPrice}</Title>
          {paymentMethod === 'QR Code' && (
            <QRCodeCanvas
              value={`Payment for Rs.${totalPrice}`}
              size={200}
              style={{ margin: '20px auto', display: 'block' }}
            />
          )}
          <Button
            type="primary"
            style={{ width: '100%', marginTop: '20px' }}
            onClick={handlePaymentSuccess}
          >
            Complete Payment
          </Button>
        </div>
      </Card>
    </div>
  );
};
export default Payment;

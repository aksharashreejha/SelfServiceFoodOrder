import React from 'react';
import { Card, Button, Row, Col, Typography } from 'antd';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
const { Title } = Typography;
const Cart = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const handleIncreaseQuantity = (index) => {
    const updatedCart = [...cartItems];
    updatedCart[index].quantity += 1;
    setCartItems(updatedCart);
  };
  const handleDecreaseQuantity = (index) => {
    const updatedCart = [...cartItems];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      setCartItems(updatedCart);
    } else {
      handleRemoveItem(index);
    }
  };
  const handleRemoveItem = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
  };
  return (
    <div>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <Card>Your cart is empty!</Card>
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {cartItems.map((item, index) => (
              <Col span={6} key={index}>
                <Card
                  hoverable
                  cover={<img alt="Food" src={`http://localhost:8080${item.imagePath}`} />}
                >
                  <Card.Meta
                    title={item.name}
                    description={
                      <div>
            <strong><p>Price: Rs.{item.price}</p></strong>
                    <strong><p>Quantity: {item.quantity}</p></strong>    
                      </div>
                    }
                  />
                  <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
                    <Button
                      type="primary"
                      icon={<MinusOutlined />}
                      onClick={() => handleDecreaseQuantity(index)}
                    />
                    <Button
                      type="primary"
                      icon={<PlusOutlined />}
                      onClick={() => handleIncreaseQuantity(index)}
                    />
                    <Button
                    
                     danger
                      onClick={() => handleRemoveItem(index)}
                    >
                      Remove
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          <Card
            style={{
              marginTop: '20px',
              textAlign: 'center',
              borderRadius: '8px',
              backgroundColor: '#f0f2f5',
              padding: '20px',
            }}
          >
            <Title level={4}>Total Amount: Rs.{totalPrice}</Title>
            <Button
              type="primary"
              style={{ marginTop: '20px' }}
              onClick={() =>
                navigate('/payment', { state: { cartItems, totalPrice } })
              }>Proceed to Payment
            </Button>
          </Card>
        </>
      )}
    </div>
  );
};
export default Cart;


// <Card
//   style={{
//     marginTop: '20px',
//     textAlign: 'center',
//     borderRadius: '8px',
//     backgroundColor: '#f0f2f5',
//     padding: '20px',
//     boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
//   }}
// >
//   <Title level={3} style={{ color: '#3a3a3a' }}>
//     Total Amount: Rs.{totalPrice}
//   </Title>
  
//   <Row justify="center" style={{ marginTop: '10px' }}>
//     <Col>
//       <Button
//         type="primary"
//         size="large"
//         style={{
//           width: '200px',
//           backgroundColor: '#1890ff',
//           borderColor: '#1890ff',
//           fontWeight: 'bold',
//           fontSize: '16px',
//         }}
//         onClick={() =>
//           navigate('/payment', { state: { cartItems, totalPrice } })
//         }
//       >
//         Proceed to Payment
//       </Button>
//     </Col>
//   </Row>
  
//   <Row justify="center" style={{ marginTop: '15px' }}>
//     <Col>
//       <Button
//         type="default"
//         size="large"
//         style={{
//           width: '200px',
//           fontSize: '14px',
//           color: '#1890ff',
//           borderColor: '#1890ff',
//         }}
//         onClick={() => navigate('/')}
//       >
//         Continue Shopping
//       </Button>
//     </Col>
//   </Row>
// </Card>

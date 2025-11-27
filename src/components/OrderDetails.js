import React from 'react';
import { useLocation } from 'react-router-dom';
import { Card, Typography, List } from 'antd';
import { QRCodeCanvas } from 'qrcode.react';

const { Title, Paragraph } = Typography;

const OrderDetails = () => {
  const location = useLocation();
  const { cartItems = [], totalPrice, name, orderId, paymentMethod } = location.state || {};

  // 🧾 Build a small string summary of the receipt
  const qrSummary = `
Order ID: ${orderId}
Customer: ${name}
Payment: ${paymentMethod}
Items:
${cartItems.map(item => `- ${item.name} x${item.quantity} (Rs.${item.price})`).join('\n')}
Total: Rs.${totalPrice}
  `.trim();

  return (
    <div style={{ padding: '20px' }}>
      <Card style={{ maxWidth: 600, margin: 'auto', borderRadius: '8px' }}>
        <Title level={2}>Order Details</Title>
        <Paragraph>{name}, your order has been placed successfully!</Paragraph>
        <Paragraph>Payment Method: {paymentMethod}</Paragraph>
        <Paragraph>Order ID: {orderId}</Paragraph>

        <List
          header={<strong>Items Ordered</strong>}
          bordered
          dataSource={cartItems}
          renderItem={(item) => (
            <List.Item>
              <strong>{item.name}</strong> - Rs.{item.price} x {item.quantity}
            </List.Item>
          )}
        />

        <Title level={4} style={{ marginTop: '20px' }}>
          Total Amount: Rs.{totalPrice}
        </Title>

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <QRCodeCanvas value={qrSummary} size={160} />
          <Paragraph style={{ marginTop: '10px' }}>
            Scan QR code to view a quick order summary.
          </Paragraph>
        </div>
      </Card>
    </div>
  );
};

export default OrderDetails;


// import React from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { Card, Typography, List, Button } from 'antd';
// const { Title, Paragraph } = Typography;
// const OrderDetails = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { cartItems, totalPrice, name, orderId, paymentMethod } = location.state || {};
//   const handleBackToHome = () => {
//     navigate('/food-items', { replace: true });
//     window.location.reload(); 
//   };
//   return (
//     <div style={{ padding: '20px' }}>
//       <Card style={{ maxWidth: 600, margin: 'auto', borderRadius: '8px' }}>
//         <Title level={2}>Order Summary</Title>
//         <Paragraph>
//           {name}, Your order has been placed successfully!
//         </Paragraph>
//         <Paragraph>
//           Payment Method: {paymentMethod}
//         </Paragraph>
//         <Paragraph>Order ID: {orderId}</Paragraph>
//         <List
//           header={<strong>Items Ordered</strong>}
//           bordered
//           dataSource={cartItems}
//           renderItem={(item) => (
//             <List.Item>
//               <strong>{item.name}</strong> - Rs.{item.price} x {item.quantity}
//             </List.Item>
//           )}
//         />
//         <Title level={4} style={{ marginTop: '20px' }}>
//           Total Amount: Rs.{totalPrice}
//         </Title>
//         <Button
//           type="primary"
//           onClick={handleBackToHome}
//           style={{ marginLeft: '20px' }}
//         >
//           Back to Home
//         </Button>
//       </Card>
//     </div>
//   );
// };
// export default OrderDetails;

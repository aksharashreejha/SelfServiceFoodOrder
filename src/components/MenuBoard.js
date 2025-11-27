import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, Row, Col, Input, message } from 'antd';
import { useNavigate } from 'react-router-dom';
const API_URL = 'http://localhost:8080/api/food-items';
const MenuBoard = ({ cartItems = [], setCartItems = () => {} }) => {
  const [foodItems, setFoodItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    fetchFoodItems();
  }, []);
  const fetchFoodItems = async () => {
    try {
      const response = await axios.get(API_URL);
      setFoodItems(response.data);
    } catch (error) {
      console.error('Error fetching food items:', error);
    }
  };
  const handleAddToCart = (item) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCartItems(
        cartItems.map(cartItem =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
    message.success(`${item.name} added to cart!`);
    navigate('/cart');
  };
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  const filteredFoodItems = foodItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <div>
      <h2>Order your food here</h2>
      <Input
        placeholder="Search for food"
        value={searchQuery}
        onChange={handleSearchChange}
        style={{ marginBottom: '20px', width: '300px' }}
      />
      <Row gutter={[16, 16]}>
        {filteredFoodItems.map((item) => (
          <Col span={6} key={item.id}>
            <Card
              hoverable
              cover={<img alt="Food" src={`http://localhost:8080${item.imagePath}`} />}
            >
              <Card.Meta
                title={item.name}
                description={
                  <>
                    <p>{item.description}</p>
                    <p>Price: Rs.{item.price}</p>
                  </>
                }
              />
              <Button
                type="primary"
                onClick={() => handleAddToCart(item)}
                style={{ marginTop: '10px' }}
              >
                Add to Cart
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
export default MenuBoard;

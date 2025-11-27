import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Input, Button, Form, Space, Modal, message, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
const API_URL = 'http://localhost:8080/api/food-items';
const FoodItem = () => {
  const [foodItems, setFoodItems] = useState([]);
  const [foodItem, setFoodItem] = useState({ name: '', description: '', imagePath: '', price: '' });
  const [editingId, setEditingId] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const navigate=useNavigate();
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
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFoodItem({ ...foodItem, [name]: value });
  };
  const handleCreateEdit = (item = null) => {
    if (item) {
      setFoodItem(item);
      setEditingId(item.id);
    } else {
      setFoodItem({ name: '', description: '', imagePath: '', price: '' });
      setEditingId(null);
    }
    setIsModalVisible(true);
  };
  const handleImageUpload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await axios.post('http://localhost:8080/api/food-items/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setFoodItem({ ...foodItem, imagePath: response.data });
      message.success('Image uploaded successfully!');
    } catch (error) {
      message.error('Error uploading image');
    }
    return false; 
  };
  const handleSubmit = async () => {
    if (!foodItem.name || !foodItem.description || !foodItem.imagePath || !foodItem.price) {
      message.warning('Please fill out all fields!');
      return;
    }
  
    const duplicate = foodItems.some(item => item.name.toLowerCase() === foodItem.name.toLowerCase());
    if (duplicate && !editingId) {
      message.warning('This food item already exists!');
      return; 
    }
  
    if (editingId) {
      try {
        await axios.put(`${API_URL}/${editingId}`, foodItem);
        message.success('Food item updated successfully!');
        fetchFoodItems();
        setIsModalVisible(false);
      } catch (error) {
        message.error('Error updating food item');
      }
    } else {
      try {
        await axios.post(API_URL, foodItem);
        message.success('Food item added successfully!');
        fetchFoodItems();
        setIsModalVisible(false);
      } catch (error) {
        message.error('Error creating food item');
      }
    }
  };
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      message.success('Food item deleted successfully!');
      fetchFoodItems();
    } catch (error) {
      message.error('Error deleting food item');
    }
  };
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Image',
      dataIndex: 'imagePath',
      key: 'imagePath',
      render: (imagePath) => <img src={`http://localhost:8080${imagePath}`} alt="Food" width={50} />,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => (
        <Space size="middle">
          <Button onClick={() => handleCreateEdit(record)} type="primary">Edit</Button>
          <Button onClick={() => handleDelete(record.id)}  type="primary"danger>Delete</Button>
        </Space>
      ),
    },
  ];
  return (
    <div>
      <h2>Manage Menu</h2>
      <Button
        type="primary"
        onClick={() => handleCreateEdit()}
        style={{ marginBottom: 20 }}
      >
        Add Food Item
      </Button>
      <Button
        type="primary"
        onClick={() => navigate('/admin')}
        style={{ marginLeft: '20px' }}
      >
        Orders
      </Button>
      <Table
        columns={columns}
        dataSource={foodItems}
        pagination={false}
        rowKey="id"
      />
      <Modal
        title={editingId ? 'Edit Food Item' : 'Create Food Item'}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={handleSubmit}
        okText={editingId ? 'Update' : 'Create'}
        cancelText="Cancel"
      >
        <Form layout="vertical">
          <Form.Item label="Name">
            <Input
              name="name"
              value={foodItem.name}
              onChange={handleInputChange}
              placeholder="Food Item Name"
            />
          </Form.Item>
          <Form.Item label="Description">
            <Input
              name="description"
              value={foodItem.description}
              onChange={handleInputChange}
              placeholder="Food Item Description"
            />
          </Form.Item>
          <Form.Item label="Image">
            <Upload
              beforeUpload={handleImageUpload}
              showUploadList={false}
            >
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
            {foodItem.imagePath && <img src={`http://localhost:8080${foodItem.imagePath}`} alt="Food" width="100" style={{ marginTop: '10px' }} />}
          </Form.Item>
          <Form.Item label="Price">
            <Input
              name="price"
              value={foodItem.price}
              onChange={handleInputChange}
              placeholder="Food Item Price"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default FoodItem;

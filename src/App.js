// import React, { useState } from 'react';
// import { Layout, Menu, Badge } from 'antd';
// import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
// import MenuBoard from './components/MenuBoard';
// import Cart from './components/Cart';
// import Payment from './components/Payment';
// import OrderDetails from './components/OrderDetails';
// import CustomHeader from './components/Header';
// import FoodItem from './components/FoodItem';
// import Orders from './components/Orders';
// const { Content, Sider } = Layout;
// const App = () => {
//   const [cartItems, setCartItems] = useState([]);
//   return (
//     <Router>
//       <Layout style={{ minHeight: '100vh' }}>
//         <CustomHeader />
//         <Layout>
//           <Sider width={200} className="site-layout-background">
//             <Menu
//               theme="dark"
//               defaultSelectedKeys={['1']}
//               style={{ height: '90%', borderRight: 0 }}
//             >
//               <Menu.Item key="1">
//                 <Link to="/food-items">Menu</Link>
//               </Menu.Item>
//               <Menu.Item key="2">
//                 <Link to="/cart">
//                    Cart <Badge count={cartItems.length} style={{ marginLeft: '10px' }} />
//                 </Link>
//               </Menu.Item>
//               {/* <Menu.Item key="3">
//                 <Link to="/payment"> Payment</Link>
//               </Menu.Item>
//               <Menu.Item key="4">
//                 <Link to="/order-details"> Order Details</Link>
//               </Menu.Item> */}
//             </Menu>
//           </Sider>
//           <Content style={{ padding: '24px', backgroundColor: '#fff' }}>
//             <Routes>
//               <Route
//                 path="/food-items"
//                 element={<MenuBoard cartItems={cartItems} setCartItems={setCartItems} />}
//               />
//               <Route
//                 path="/cart"
//                 element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}
//               />
//               <Route path="/payment" element={<Payment />} />
//               <Route path="/order-details" element={<OrderDetails />} />
//               <Route path="/admin" element={<Orders />} />
//               <Route path="/admin/managemenu" element={<FoodItem />} />
//               <Route path="/" element={<MenuBoard />} />
//             </Routes>
//           </Content>
//         </Layout>
//       </Layout>
//     </Router>
//   );
// };
// export default App;

import React, { useState } from 'react';
import { Layout, Menu, Badge } from 'antd';
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from 'react-router-dom';
import MenuBoard from './components/MenuBoard';
import Cart from './components/Cart';
import Payment from './components/Payment';
import OrderDetails from './components/OrderDetails';
import CustomHeader from './components/Header';
import FoodItem from './components/FoodItem';
import Orders from './components/Orders';
const { Content, Sider } = Layout;
const App = () => {
  const [cartItems, setCartItems] = useState([]);
  return (
    <Router>
      <AppRoutes cartItems={cartItems} setCartItems={setCartItems} />
    </Router>
  );
};
const AppRoutes = ({ cartItems, setCartItems }) => {
  const location = useLocation(); 
  const showSidebar = !location.pathname.startsWith('/admin');
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <CustomHeader />
      <Layout>
        {showSidebar && (
          <Sider width={200} className="site-layout-background">
            <Menu
              theme="dark"
              defaultSelectedKeys={['1']}
              style={{ height: '90%', borderRight: 0 }}
            >
              <Menu.Item key="1">
                <Link to="/food-items">Menu</Link>
              </Menu.Item>
              <Menu.Item key="2">
                <Link to="/cart">
                  Cart <Badge count={cartItems.length} style={{ marginLeft: '10px' }} />
                </Link>
              </Menu.Item>
            </Menu>
          </Sider>
        )}
        <Content style={{ padding: '24px', backgroundColor: '#fff' }}>
          <Routes>
            <Route
              path="/food-items"
              element={<MenuBoard cartItems={cartItems} setCartItems={setCartItems} />}
            />
            <Route
              path="/cart"
              element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}
            />
            <Route path="/payment" element={<Payment />} />
            <Route path="/order-details" element={<OrderDetails />} />
            <Route path="/admin" element={<Orders />} />
            <Route path="/admin/managemenu" element={<FoodItem />} />
            {/* <Route path="/antdesign" element={<AntDesign />} /> */}
            {/* <Route path="/" element={<MenuBoard />} /> */}
            <Route path="/" element={<MenuBoard cartItems={cartItems} setCartItems={setCartItems} />}/>
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
};
export default App;








import { List } from 'antd';

const data = ['Item 1', 'Item 2', 'Item 3'];

const App = () => (
  <List
    bordered
    dataSource={data}
    renderItem={(item) => <List.Item>{item}</List.Item>}
  />
);

export default App;

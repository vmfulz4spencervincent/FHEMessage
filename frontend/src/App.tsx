import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout, Menu, Space } from 'antd';
import { WalletProvider } from './contexts/WalletContext';
import { WalletConnection } from './components/WalletConnection';
import { Inbox } from './pages/Inbox';

const { Header, Content } = Layout;
const queryClient = new QueryClient();

const AppContent: React.FC = () => (
  <Layout style={{ minHeight: '100vh' }}>
    <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Menu mode="horizontal" selectable={false} items={[{ key: 'inbox', label: <Link to="/">Inbox</Link> }]} />
      <Space><WalletConnection /></Space>
    </Header>
    <Content>
      <Routes>
        <Route path="/" element={<Inbox />} />
      </Routes>
    </Content>
  </Layout>
);

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <WalletProvider>
      <Router>
        <AppContent />
      </Router>
    </WalletProvider>
  </QueryClientProvider>
);

export default App;



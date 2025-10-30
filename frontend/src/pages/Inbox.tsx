import React, { useEffect, useState } from 'react';
import { Card, List, Typography, Button, Space, Input } from 'antd';
import { messagingService } from '../services/blockchain';
import { ensureKeyRegistered, encryptMessage } from '../utils/fhe';
import { useWallet } from '../contexts/WalletContext';

const { Title, Text } = Typography;

export const Inbox: React.FC = () => {
  const { isConnected, address } = useWallet();
  const [items, setItems] = useState<Array<{ from: string; to: string; encryptedContent: string; timestamp: number }>>([]);
  const [to, setTo] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!isConnected || !address) return;
    const list = await messagingService.listInbox(address);
    setItems(list.reverse());
  };

  useEffect(() => { load(); }, [isConnected, address]);

  const onSend = async () => {
    if (!to || !content) return;
    setLoading(true);
    try {
      if (address) {
        await ensureKeyRegistered(address);
        await ensureKeyRegistered(to);
      }
      const cipher = await encryptMessage(content);
      await messagingService.sendMessage(to, cipher);
      setContent('');
      await load();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <Title level={3}>FHEMessage Inbox</Title>

      <Card style={{ marginBottom: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Input placeholder="Recipient address" value={to} onChange={(e) => setTo(e.target.value)} />
          <Input.TextArea rows={3} placeholder="Message content (encrypted on send)" value={content} onChange={(e) => setContent(e.target.value)} />
          <Button type="primary" onClick={onSend} loading={loading} disabled={!isConnected}>Send</Button>
        </Space>
      </Card>

      <Card>
        <List
          header={<div>Messages</div>}
          dataSource={items}
          renderItem={(item) => (
            <List.Item>
              <Space direction="vertical">
                <Text strong>From: {item.from}</Text>
                <Text type="secondary">Encrypted: {item.encryptedContent}</Text>
                <Text type="secondary">Time: {new Date(item.timestamp * 1000).toLocaleString()}</Text>
              </Space>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};



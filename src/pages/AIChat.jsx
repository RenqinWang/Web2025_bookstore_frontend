import React, { useState, useRef, useEffect } from 'react';
import { Layout, Input, Button, List, Card, Avatar, Typography, Spin, message as antMessage } from 'antd';
import { SendOutlined, RobotOutlined, UserOutlined } from '@ant-design/icons';
import chatService from '../services/chatService';
import { useAuth } from '../contexts/AuthContext';

const { Content } = Layout;
const { TextArea } = Input;

const AIChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      content: '你好！我是智能图书管理员助手。我可以帮你查询书籍、推荐好书，或者回答关于书店的问题。请问有什么可以帮你的吗？'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { currentUser } = useAuth();

  // Generate a session ID or use user ID if available
  const sessionId = currentUser ? `user_${currentUser.id}` : 'guest_session';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: inputValue
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await chatService.sendMessage(userMessage.content, sessionId);
      
      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        content: response.output
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      antMessage.error('发送消息失败，请稍后重试');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Content style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      <Card 
        title="AI 智能图书助手" 
        style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
        styles={{ body: { flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column' } }}
      >
        <div style={{ flex: 1 }}>
          <List
            itemLayout="horizontal"
            dataSource={messages}
            renderItem={item => (
              <List.Item style={{ border: 'none', padding: '10px 0' }}>
                <div style={{ 
                  display: 'flex', 
                  width: '100%', 
                  flexDirection: item.sender === 'user' ? 'row-reverse' : 'row',
                  alignItems: 'flex-start'
                }}>
                  <Avatar 
                    icon={item.sender === 'user' ? <UserOutlined /> : <RobotOutlined />} 
                    style={{ 
                      backgroundColor: item.sender === 'user' ? '#1890ff' : '#52c41a',
                      margin: item.sender === 'user' ? '0 0 0 10px' : '0 10px 0 0'
                    }} 
                  />
                  <div style={{ 
                    maxWidth: '70%', 
                    backgroundColor: item.sender === 'user' ? '#e6f7ff' : '#f6f6f6',
                    padding: '10px 15px',
                    borderRadius: '10px',
                    borderTopRightRadius: item.sender === 'user' ? '2px' : '10px',
                    borderTopLeftRadius: item.sender === 'ai' ? '2px' : '10px'
                  }}>
                    <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {item.content}
                    </div>
                  </div>
                </div>
              </List.Item>
            )}
          />
          {loading && (
            <div style={{ padding: '10px 0', display: 'flex', alignItems: 'center' }}>
              <Avatar icon={<RobotOutlined />} style={{ backgroundColor: '#52c41a', marginRight: '10px' }} />
              <Spin size="small" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </Card>
      
      <div style={{ marginTop: '20px', display: 'flex' }}>
        <TextArea
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入您的问题..."
          autoSize={{ minRows: 1, maxRows: 4 }}
          style={{ marginRight: '10px' }}
          disabled={loading}
        />
        <Button 
          type="primary" 
          icon={<SendOutlined />} 
          onClick={handleSend}
          loading={loading}
          style={{ height: 'auto' }}
        >
          发送
        </Button>
      </div>
    </Content>
  );
};

export default AIChat;

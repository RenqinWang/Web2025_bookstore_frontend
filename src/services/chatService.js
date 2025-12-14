import axios from 'axios';

// 注意：这里使用的是文档中提供的独立端口 5678
const CHAT_API_URL = 'http://localhost:5678/webhook-test';

const chatService = {
  /**
   * 发送聊天消息
   * @param {string} message 用户消息
   * @param {string} sessionId 会话ID
   * @returns {Promise} AI响应
   */
  sendMessage: async (message, sessionId) => {
    try {
      const response = await axios.post(`${CHAT_API_URL}/chat`, {
        message,
        sessionId
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error('请求失败');
      }
    } catch (error) {
      console.error('发送消息错误:', error);
      throw error;
    }
  }
};

export default chatService;

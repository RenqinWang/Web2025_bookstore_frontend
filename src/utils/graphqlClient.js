/**
 * GraphQL 请求客户端
 * @param {string} query - GraphQL 查询语句
 * @param {object} variables - 查询变量
 * @returns {Promise<object>} - 查询结果
 */
export async function graphqlRequest(query, variables = {}) {
  const response = await fetch('http://localhost:5173/api/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // 如果需要认证，添加 token
      // 'Authorization': `Bearer ${getToken()}`
    },
    credentials: 'include', // 发送cookies（用于session认证）
    body: JSON.stringify({
      query,
      variables
    })
  });

  const result = await response.json();
  
  if (result.errors) {
    console.error('GraphQL Errors:', result.errors);
    throw new Error(result.errors[0].message);
  }
  
  return result.data;
}

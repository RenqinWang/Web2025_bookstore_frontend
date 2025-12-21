import React, { useState } from 'react';
import { Input, Button, Card, List, Pagination, Spin, Alert, Row, Col, Tag } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { graphqlRequest } from '../utils/graphqlClient';
import { SEARCH_BOOKS_BY_TITLE } from '../graphql/bookQueries';

const { Meta } = Card;

function BookSearch() {
  const [searchTitle, setSearchTitle] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const [searched, setSearched] = useState(false);

  const handleSearch = async (page = 1) => {
    if (!searchTitle.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setSearched(true);
    
    try {
      // 使用变量发送 GraphQL 请求
      // 注意：后端分页通常从0开始，Ant Design分页从1开始
      const data = await graphqlRequest(SEARCH_BOOKS_BY_TITLE, {
        title: searchTitle,
        page: page - 1,
        size: pagination.pageSize
      });

      if (data && data.searchBooksByTitle) {
        setBooks(data.searchBooksByTitle.content);
        setPagination({
          current: data.searchBooksByTitle.number + 1,
          pageSize: data.searchBooksByTitle.size,
          total: data.searchBooksByTitle.totalElements
        });
      } else {
        setBooks([]);
      }
    } catch (error) {
      console.error('搜索失败:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const onPageChange = (page) => {
    handleSearch(page);
  };

  return (
    <div className="book-search" style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <Input.Search
          placeholder="请输入书名关键词 (GraphQL搜索)..."
          allowClear
          enterButton="搜索"
          size="large"
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          onSearch={() => handleSearch(1)}
          loading={loading}
          style={{ maxWidth: 600 }}
        />
      </div>

      {error && (
        <Alert
          message="搜索出错"
          description={error}
          type="error"
          showIcon
          style={{ marginBottom: '20px' }}
        />
      )}

      {searched && !loading && books.length === 0 && !error && (
        <div style={{ textAlign: 'center', color: '#999' }}>
          未找到相关书籍
        </div>
      )}

      <Spin spinning={loading}>
        {books.length > 0 && (
          <>
            <Row gutter={[16, 16]}>
              {books.map(book => (
                <Col xs={24} sm={12} md={8} lg={6} xl={6} key={book.id}>
                  <Card
                    hoverable
                    cover={
                      <img 
                        alt={book.title} 
                        src={book.coverUrl || 'https://via.placeholder.com/150'} 
                        style={{ height: 200, objectFit: 'cover' }}
                      />
                    }
                  >
                    <Meta 
                      title={book.title} 
                      description={
                        <div>
                          <p>作者: {book.author}</p>
                          <p style={{ color: '#f50', fontWeight: 'bold' }}>¥{book.price}</p>
                          <div style={{ marginTop: 5 }}>
                            {book.category && <Tag color="blue">{book.category.name}</Tag>}
                            <Tag color="green">库存: {book.stock}</Tag>
                          </div>
                        </div>
                      } 
                    />
                  </Card>
                </Col>
              ))}
            </Row>
            
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <Pagination
                current={pagination.current}
                pageSize={pagination.pageSize}
                total={pagination.total}
                onChange={onPageChange}
                showSizeChanger={false}
              />
            </div>
          </>
        )}
      </Spin>
    </div>
  );
}

export default BookSearch;

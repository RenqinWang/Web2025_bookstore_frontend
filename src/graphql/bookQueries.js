/**
 * 根据书名搜索书籍的 GraphQL 查询
 * 使用变量以便复用查询语句
 */
export const SEARCH_BOOKS_BY_TITLE = `
  query SearchBooksByTitle($title: String!, $page: Int, $size: Int) {
    searchBooksByTitle(title: $title, page: $page, size: $size) {
      content {
        id
        title
        author
        price
        coverUrl
        description
        rating
        stock
        isbn
        status
        category {
          id
          name
          description
        }
        favorite
      }
      totalElements
      totalPages
      number
      size
      numberOfElements
      first
      last
      empty
    }
  }
`;

/**
 * 复合搜索查询（根据书名或作者）
 */
export const SEARCH_BOOKS = `
  query SearchBooks($query: String, $categoryId: Int, $page: Int, $size: Int) {
    searchBooks(query: $query, categoryId: $categoryId, page: $page, size: $size) {
      content {
        id
        title
        author
        price
        coverUrl
        description
        rating
        stock
        isbn
        status
        category {
          id
          name
        }
        favorite
      }
      totalElements
      totalPages
      number
      size
    }
  }
`;

/**
 * 根据ID查询单本书籍
 */
export const GET_BOOK_BY_ID = `
  query GetBookById($id: Int!) {
    bookById(id: $id) {
      id
      title
      author
      price
      coverUrl
      description
      rating
      stock
      isbn
      status
      category {
        id
        name
        description
      }
      favorite
    }
  }
`;

/**
 * 查询所有书籍
 */
export const GET_ALL_BOOKS = `
  query GetAllBooks($page: Int, $size: Int) {
    allBooks(page: $page, size: $size) {
      content {
        id
        title
        author
        price
        coverUrl
        rating
        stock
        category {
          id
          name
        }
      }
      totalElements
      totalPages
    }
  }
`;

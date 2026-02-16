export interface PaginationQuery {
  page?: number | string;
  limit?: number | string;
}

export const getPagination = (query: PaginationQuery) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.max(1, Math.min(100, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};


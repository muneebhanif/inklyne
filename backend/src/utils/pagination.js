/**
 * Creates a pagination object for Mongoose queries.
 * @param {object} query - The request query object (e.g., req.query).
 * @param {number} defaultLimit - The default number of items per page.
 * @returns {{limit: number, skip: number, page: number}} Pagination object.
 */
export const getPagination = (query, defaultLimit = 20) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || defaultLimit;
  const skip = (page - 1) * limit;

  return { limit, skip, page };
};

const db = {
  select: jest.fn(),
  insert: jest.fn(),
  update: jest.fn(),
  del: jest.fn(),
  where: jest.fn().mockReturnThis(),
  first: jest.fn(),
  join: jest.fn().mockReturnThis(),
};

export default db;

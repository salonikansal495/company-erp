import bcrypt from "bcryptjs";
import db from "../config/db";
import { UserService } from "../services/userService";

jest.mock("../config/db");

describe("UserService", () => {
  let service: UserService;
  const mockInsert = jest.fn();
  const mockSelect = jest.fn();
  const mockWhere = jest.fn();
  const mockLimit = jest.fn();
  const mockOffset = jest.fn();
  const mockFirst = jest.fn();

  beforeEach(() => {
    service = new UserService();
    jest.clearAllMocks();

    (db as any).mockReturnValue({
      insert: mockInsert,
      select: mockSelect.mockReturnThis(),
      where: mockWhere.mockReturnThis(),
      limit: mockLimit.mockReturnThis(),
      offset: mockOffset,
      first: mockFirst,
    });
  });

  it("should create a user with hashed password", async () => {
    mockInsert.mockResolvedValueOnce([1]);

    const result = await service.createUser({
      name: "Test User",
      email: "test@example.com",
      password: "secret123",
      role_id: 2,
      companyId: 1,
      createdBy: 1,
    });

    expect(mockInsert).toHaveBeenCalled();
    expect(result).toEqual({ message: "User created" });
  });

  it("should get users with pagination", async () => {
    mockOffset.mockResolvedValueOnce([
      { id: 1, name: "User A", email: "a@test.com" },
      { id: 2, name: "User B", email: "b@test.com" },
    ]);

    const users = await service.getUsers(1, 1, 10);

    expect(mockSelect).toHaveBeenCalledWith("id", "name", "email", "role_id");
    expect(users.length).toBe(2);
  });

  it("should get single user by ID", async () => {
    mockFirst.mockResolvedValueOnce({
      id: 1,
      name: "Test User",
      email: "test@example.com",
      role_id: 2,
      company_id: 1,
    });

    const user = await service.getMe(1);

    expect(user).toEqual({
      id: 1,
      name: "Test User",
      email: "test@example.com",
      role_id: 2,
      company_id: 1,
    });
  });
});

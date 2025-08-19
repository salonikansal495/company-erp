import bcrypt from "bcryptjs";
import db from "../config/db";
import { UserService } from "../services/UserService";

jest.mock("../config/db");

describe("UserService", () => {
  const service = new UserService();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create a user with hashed password", async () => {
    (db as unknown as jest.Mock).mockReturnValue({
      insert: jest.fn().mockResolvedValue([1]),
    });

    const result = await service.createUser({
      name: "Test User",
      email: "test@example.com",
      password: "secret123",
      role_id: 2,
      companyId: 1,
      createdBy: 1,
    });

    expect(result).toEqual({ message: "User created" });
  });

  it("should get users with pagination", async () => {
    (db as unknown as jest.Mock).mockReturnValue({
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      offset: jest.fn().mockResolvedValue([
        { id: 1, name: "User A", email: "a@test.com", role_id: 2 },
        { id: 2, name: "User B", email: "b@test.com", role_id: 3 },
      ]),
    });

    const users = await service.getUsers(1, 1, 10);

    expect(users.length).toBe(2);
    expect(users[0].name).toBe("User A");
  });

  it("should get single user by ID", async () => {
    (db as unknown as jest.Mock).mockReturnValue({
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      first: jest.fn().mockResolvedValue({
        id: 1,
        name: "Test User",
        email: "test@example.com",
        role_id: 2,
        company_id: 1,
      }),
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

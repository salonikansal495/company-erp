import bcrypt from "bcryptjs";
import db from "../config/db";
import { AuthService } from "../services/authService";

jest.mock("../config/db");

describe("AuthService", () => {
  let service: AuthService;
  const mockWhere = jest.fn();
  const mockFirst = jest.fn();

  beforeEach(() => {
    service = new AuthService();
    jest.clearAllMocks();

    (db as any).mockReturnValue({
      where: mockWhere.mockReturnThis(),
      first: mockFirst,
    });
  });

  it("should throw error if user not found", async () => {
    mockFirst.mockResolvedValueOnce(null);

    await expect(service.login("no@user.com", "test123")).rejects.toThrow(
      "User not found"
    );
  });

  it("should throw error if password is invalid", async () => {
    mockFirst.mockResolvedValueOnce({
      id: 1,
      email: "user@test.com",
      password: await bcrypt.hash("correctpass", 10),
      company_id: 1,
      role_id: 1,
    });

    await expect(service.login("user@test.com", "wrongpass")).rejects.toThrow(
      "Invalid credentials"
    );
  });

  it("should return JWT if login successful", async () => {
    mockFirst.mockResolvedValueOnce({
      id: 1,
      email: "ram@gmail.com",
      password: await bcrypt.hash("1234", 10),
      company_id: 1,
      role_id: 1,
    });

    const token = await service.login("ram@gmail.com", "1234");

    expect(typeof token).toBe("string");
    expect(token.split(".")).toHaveLength(3);
  });
});

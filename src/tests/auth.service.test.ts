import bcrypt from "bcryptjs";
import { JwtUtil } from "../utils/jwt";
import db from "../config/db";
import { AuthService } from "../services/AuthService";

jest.mock("../config/db");

describe("AuthService", () => {
  const service = new AuthService();

  it("should throw error if user not found", async () => {
    (db.where as jest.Mock).mockReturnThis();
    (db.first as jest.Mock).mockResolvedValue(null);

    await expect(service.login("no@user.com", "test123")).rejects.toThrow(
      "User not found"
    );
  });

  it("should throw error if password is invalid", async () => {
    (db.where as jest.Mock).mockReturnThis();
    (db.first as jest.Mock).mockResolvedValue({
      id: 1,
      email: "user@test.com",
      password_hash: await bcrypt.hash("correctpass", 10),
      company_id: 1,
      role_id: 1,
    });

    await expect(service.login("user@test.com", "wrongpass")).rejects.toThrow(
      "Invalid credentials"
    );
  });

  it("should return a JWT if login successful", async () => {
    (db.where as jest.Mock).mockReturnThis();
    (db.first as jest.Mock).mockResolvedValue({
      id: 1,
      email: "ram@gmail.com",
      password_hash: await bcrypt.hash("1234", 10),
      company_id: 1,
      role_id: 1,
    });

    const token = await service.login("user@test.com", "test123");
    expect(typeof token).toBe("string");
    expect(token).toContain(".");
  });
});

import { Request, Response } from "express";
import { AuthService } from "../services/authService";
import { AuthController } from "../controllers/authController";

jest.mock("../services/authService"); // mock the AuthService

describe("AuthController", () => {
  let authController: AuthController;
  let mockAuthService: jest.Mocked<AuthService>;
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;

  beforeEach(() => {
    mockAuthService = new AuthService() as jest.Mocked<AuthService>;
    authController = new AuthController();

    // Replace real service with mock
    (authController as any).authService = mockAuthService;

    mockReq = { body: {} };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
    };
  });

  describe("login", () => {
    it("should return token if login successful", async () => {
      mockReq.body = { email: "ram@gmail.com", password: "1234" };
      mockAuthService.login.mockResolvedValue("fake-jwt-token");

      await authController.login(mockReq as Request, mockRes as Response);

      expect(mockAuthService.login).toHaveBeenCalledWith(
        "ram@gmail.com",
        "1234"
      );
      expect(mockRes.json).toHaveBeenCalledWith({ token: "fake-jwt-token" });
    });

    it("should handle invalid credentials", async () => {
      mockReq.body = { email: "wrong@test.com", password: "bad" };
      mockAuthService.login.mockRejectedValue(new Error("Invalid credentials"));

      await expect(
        authController.login(mockReq as Request, mockRes as Response)
      ).rejects.toThrow("Invalid credentials");
    });
  });
});

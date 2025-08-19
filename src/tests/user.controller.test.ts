import { Request, Response } from "express";
import { UserService } from "../services/userService";
import { UserController } from "../controllers/userController";

jest.mock("../services/userService"); // mock UserService
interface AuthRequest extends Request {
  user?: {
    id: number;
    companyId: number;
    role?: number;
  };
}
describe("UserController", () => {
  let userController: UserController;
  let mockUserService: jest.Mocked<UserService>;
  let mockReq: Partial<AuthRequest>;
  let mockRes: Partial<Response>;

  beforeEach(() => {
    mockUserService = new UserService() as jest.Mocked<UserService>;
    userController = new UserController();

    (userController as any).userService = mockUserService;

    mockReq = {
      query: { page: "1", limit: "10" },
      user: { companyId: 1 } as any, // because your AuthRequest adds user
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
    };
  });

  describe("getUsers", () => {
    it("should return users list", async () => {
      const users = [
        { id: 1, name: "User A" },
        { id: 2, name: "User B" },
      ];
      mockUserService.getUsers.mockResolvedValue(users);

      await userController.getUsers(mockReq as Request, mockRes as Response);

      expect(mockUserService.getUsers).toHaveBeenCalled();
      expect(mockRes.json).toHaveBeenCalledWith(users);
    });
  });

  describe("createUser", () => {
    it("should create a user", async () => {
      mockReq = {
        body: {
          name: "saloni",
          email: "newuser@test.com",
          password: "1234",
          role_id: 1,
          companyId: 2,
          createdBy: 1,
        },
        user: { companyId: 2, id: 1 } as any,
      };

      mockUserService.createUser.mockResolvedValue({ message: "User created" });

      await userController.createUser(mockReq as Request, mockRes as Response);

      expect(mockUserService.createUser).toHaveBeenCalledWith(mockReq.body);
      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith({ message: "User created" });
    });
  });
});

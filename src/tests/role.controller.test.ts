import { Request, Response } from "express";
import { RoleService } from "../services/roleService";
import { RoleController } from "../controllers/roleController";

jest.mock("../services/RoleService");
describe("RoleController", () => {
  let roleController: RoleController;
  let mockRoleService: jest.Mocked<RoleService>;
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  beforeEach(() => {
    mockRoleService = new RoleService() as jest.Mocked<RoleService>;
    roleController = new RoleController();
    // Replace real service with mock
    (roleController as any).roleService = mockRoleService;
    mockReq = {};
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
    };
  });
  describe("getRoles", () => {
    it("should return roles from RoleService", async () => {
      const roles = [
        { id: 1, name: "Admin" },
        { id: 2, name: "User" },
      ];
      mockRoleService.getRoles.mockResolvedValue(roles);
      await roleController.getRoles(mockReq as Request, mockRes as Response);
      expect(mockRoleService.getRoles).toHaveBeenCalledTimes(1);
      expect(mockRes.json).toHaveBeenCalledWith(roles);
    });
    it("should handle errors gracefully", async () => {
      const error = new Error("Database error");
      mockRoleService.getRoles.mockRejectedValue(error);
      await expect(
        roleController.getRoles(mockReq as Request, mockRes as Response)
      ).rejects.toThrow("Database error"); // since no try/catch in controller
    });
  });
});

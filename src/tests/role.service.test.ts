import { RoleService } from "../services/roleService";
import db from "../config/db";
describe("RoleService", () => {
  let service: RoleService;
  const mockSelect = jest.fn();
  beforeEach(() => {
    service = new RoleService();
    jest.clearAllMocks();
    (db as any) = jest.fn().mockReturnValue({
      select: mockSelect,
    });
  });
  it("should fetch roles successfully", async () => {
    const mockRoles = [{ id: 1, name: "Admin" }];
    mockSelect.mockResolvedValueOnce(mockRoles);
    const result = await service.getRoles();
    expect(db).toHaveBeenCalledWith("roles");
    expect(mockSelect).toHaveBeenCalledWith("*");
    expect(result).toEqual(mockRoles);
  });
  it("should handle db error", async () => {
    mockSelect.mockRejectedValueOnce(new Error("DB error"));
    await expect(service.getRoles()).rejects.toThrow("DB error");
    expect(db).toHaveBeenCalledWith("roles");
    expect(mockSelect).toHaveBeenCalledWith("*");
  });
});

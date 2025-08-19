import { RoleService } from "../services/RoleService";
import db from "../config/db";

jest.mock("../config/db");

describe("RoleService", () => {
  const service = new RoleService();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return all roles", async () => {
    // mock knex chain: db("roles").select("*")
    (db as unknown as jest.Mock).mockReturnValue({
      select: jest.fn().mockResolvedValue([
        { id: 1, name: "Admin" },
        { id: 2, name: "Manager" },
      ]),
    });

    const roles = await service.getRoles();

    expect(Array.isArray(roles)).toBe(true);
    expect(roles.length).toBe(2);
    expect(roles[0].name).toBe("Admin");
  });
});

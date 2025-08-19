import { Request, Response } from "express";
import { RoleService } from "../services/RoleService";

export class RoleController {
  private roleService: RoleService;

  constructor() {
    this.roleService = new RoleService();
  }

  getRoles = async (req: Request, res: Response) => {
    const roles = await this.roleService.getRoles();
    res.json(roles);
  };
}

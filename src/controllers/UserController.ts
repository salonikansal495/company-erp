import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { UserService } from "../services/UserService";

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  createUser = async (req: AuthRequest, res: Response) => {
    try {
      const { name, email, password, role_id } = req.body;
      const result = await this.userService.createUser({
        name,
        email,
        password,
        role_id,
        companyId: req.user!.companyId,
        createdBy: req.user!.id,
      });
      res.status(201).json(result);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  };

  getUsers = async (req: AuthRequest, res: Response) => {
    const { page = 1, limit = 10 } = req.query as { page?: any; limit?: any };
    const users = await this.userService.getUsers(
      req.user!.companyId,
      +page,
      +limit
    );
    res.json(users);
  };

  getMe = async (req: AuthRequest, res: Response) => {
    const me = await this.userService.getMe(req.user!.id);
    res.json(me);
  };
}

import bcrypt from "bcryptjs";
import db from "../config/db";
import { JwtUtil } from "../utils/jwt";

export class AuthService {
  async login(email: string, password: string) {
    const user = await db("users").where({ email, is_deleted: 0 }).first();
    if (!user) throw new Error("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Invalid credentials");

    return JwtUtil.generateToken({
      id: user.id,
      companyId: user.company_id,
      role: user.role_id,
    });
  }
}

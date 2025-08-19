import db from "../config/db";
import bcrypt from "bcryptjs";

export class UserService {
  async createUser(data: {
    name: string;
    email: string;
    password: string;
    role_id: number;
    companyId: number;
    createdBy: number;
  }) {
    const password_hash = await bcrypt.hash(data.password, 10);
    await db("users").insert({
      name: data.name,
      email: data.email,
      password: password_hash,
      role_id: data.role_id,
      company_id: data.companyId,
      created_by: data.createdBy,
    });
    return { message: "User created" };
  }

  async getUsers(companyId: number, page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    return db("users")
      .select("id", "name", "email", "role_id")
      .where({ company_id: companyId, is_deleted: 0 })
      .limit(limit)
      .offset(offset);
  }

  async getMe(userId: number) {
    return db("users")
      .select("id", "name", "email", "role_id", "company_id")
      .where({ id: userId })
      .first();
  }
}

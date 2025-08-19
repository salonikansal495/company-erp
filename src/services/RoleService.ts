import db from "../config/db";

export class RoleService {
  async getRoles() {
    return db("roles").select("*");
  }
}

import request from "supertest";
import app from "../server";

describe("Role Controller", () => {
  let token: string;

  beforeAll(async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "admin@techcorp.com", password: "admin123" });

    token = res.body.token;
  });

  it("should list roles", async () => {
    const res = await request(app)
      .get("/roles")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

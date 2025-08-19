import request from "supertest";
import app from "../server";

describe("User Controller", () => {
  let token: string;

  beforeAll(async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "admin@techcorp.com", password: "admin123" });

    token = res.body.token;
  });

  it("should list users", async () => {
    const res = await request(app)
      .get("/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should create a user", async () => {
    const res = await request(app)
      .post("/users")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "saloni",
        email: "newuser@test.com",
        password: "1234",
        role_id: 1,
        companyId: 2,
        createdBy: 1,
      });

    expect(res.status).toBe(201);
    expect(res.body.message).toBe("User created");
  });
});

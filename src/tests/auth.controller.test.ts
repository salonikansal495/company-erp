import request from "supertest";
import app from "../server"; // your express app

describe("Auth Controller", () => {
  it("should fail login with wrong credentials", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "wrong@test.com", password: "bad" });

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Invalid credentials");
  });

  it("should login with seeded admin", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "ram@gmail.com", password: "1234" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });
});

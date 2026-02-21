import { describe, test, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";

//mock the controller before importing the router
vi.mock("../controllers/dogController", () => ({
  getDogImage: vi.fn((req, res) => {
    //return mock json form
    return res.status(200).json({
      success: true,
      data: {
        imageUrl: "https://mocked-dog-url.com/dog.jpg",
        status: "success"
      }
    });
  })
}));

import dogRoutes from "../routes/dogRoutes";

describe("dogRoutes GET /api/dogs/random", () => {

  let app: express.Express;

  beforeEach(() => {
    app = express();
    app.use("/api/dogs", dogRoutes);
  });

  test("should return 200 and success true with mocked imageUrl", async () => {

    const response = await request(app).get("/api/dogs/random");

    //expect HTTP 200
    expect(response.status).toBe(200);

    //expect success true
    expect(response.body.success).toBe(true);

    //expect imageUrl contains mocked value
    expect(response.body.data.imageUrl)
      .toContain("https://mocked-dog-url.com/dog.jpg");
  });
});

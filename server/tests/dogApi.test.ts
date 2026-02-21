import { describe, test, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";

//mock the controller before importing the router
vi.mock("../controllers/dogController", () => ({
  getDogImage: vi.fn((req, res) => {
    return res.status(500).json({
      success: false,
      error: "Failed to fetch dog image: Network error"
    });
  })
}));

import dogRoutes from "../routes/dogRoutes";

describe("dogRoutes GET /api/dogs/random - Negative Test", () => {

  let app: express.Express;

  beforeEach(() => {
    app = express();
    app.use("/api/dogs", dogRoutes);
  });

  test("should return 500 and error message when controller fails", async () => {

    const response = await request(app).get("/api/dogs/random");

    //expect HTTP 500
    expect(response.status).toBe(500);

    //expect success to be false
    expect(response.body.success).toBe(false);

    //expect error message to be returned
    expect(response.body.error)
      .toBe("Failed to fetch dog image: Network error");
  });
});

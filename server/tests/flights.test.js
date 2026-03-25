const request = require("supertest");
const app = require("../app");

describe("FLIGHT API", () => {
  test("should create a flight", async () => {
    const res = await request(app).post("/flights").send({
      fromLocation: "New York",
      toLocation: "Los Angeles",
      departureTime: "2024-12-01T10:00:00Z",
      arrivalTime: "2024-12-01T14:00:00Z",
      aircraftType: "Boeing 737",
      aircraftNumber: "AA123",
      pilotName: "John Doe",
      economyCapacity: 150,
      businessCapacity: 20,
    });
    expect(res.statusCode).toBe(200);
  });
});

import { Point } from "../../src/entities/Point";

describe("Point smoke", () => {
  it("keeps its coordinates", () => {
    expect(new Point(1, 2, 3).x).toBe(1);
  });
});

import { Point } from "../../src/entities/Point";

describe("Point", () => {
  it("считает расстояние до начала координат", () => {
    const point = new Point(3, 4, 0);
    expect(point.distanceToOrigin()).toBe(5);
  });
});

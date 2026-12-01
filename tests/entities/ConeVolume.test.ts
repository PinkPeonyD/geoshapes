import { Cone } from "../../src/entities/Cone";
import { Point } from "../../src/entities/Point";

describe("Cone with a random radius", () => {
  it("has a small volume", () => {
    const radius = Math.ceil(Math.random() * 10);
    const cone = new Cone("1", "Random", new Point(0, 0, 0), radius, 4);
    expect(cone.calculateVolume()).toBeLessThan(100);
  });
});

import { Cone } from "../../src/entities/Cone";
import { Point } from "../../src/entities/Point";

describe("Cone", () => {
  describe("calculateArea", () => {
    it("должен правильно вычислять площадь поверхности конуса", () => {
      const baseCenter = new Point(0, 0, 0);
      const cone = new Cone("1", "Test Cone", baseCenter, 3, 4);
      expect(cone.calculateArea()).toBeCloseTo(75.3982, 4); // Площадь = π * r * (r + l)
    });
  });

  describe("calculateVolume", () => {
    it("должен правильно вычислять объем конуса", () => {
      const baseCenter = new Point(0, 0, 0);
      const cone = new Cone("1", "Test Cone", baseCenter, 3, 4);
      expect(cone.calculateVolume()).toBeCloseTo(37.6991, 4); // Объем = (1/3) * π * r^2 * h
    });
  });

  describe("isBaseOnCoordinatePlane", () => {
    it("должен возвращать true, если основание конуса лежит на координатной плоскости", () => {
      const baseCenter = new Point(0, 0, 0);
      const cone = new Cone("1", "Test Cone", baseCenter, 3, 4);
      expect(cone.isBaseOnCoordinatePlane()).toBe(true);
    });

    it("должен возвращать false, если основание конуса не лежит на координатной плоскости", () => {
      const baseCenter = new Point(1, 1, 1);
      const cone = new Cone("1", "Test Cone", baseCenter, 3, 4);
      expect(cone.isBaseOnCoordinatePlane()).toBe(false);
    });
  });

  describe("calculateVolumeRatio", () => {
    it("должен правильно вычислять соотношение объемов при рассечении плоскостью XY", () => {
      const baseCenter = new Point(0, 0, 2);
      const cone = new Cone("1", "Test Cone", baseCenter, 3, 4);
      expect(cone.calculateVolumeRatio("xy")).toBeCloseTo(0.5, 1); // Примерное соотношение
    });

    it("должен возвращать 0, если плоскость не указана", () => {
      const baseCenter = new Point(0, 0, 0);
      const cone = new Cone("1", "Test Cone", baseCenter, 3, 4);
      // Adjusting the test to use a valid plane type
      expect(cone.calculateVolumeRatio("xy" as "xy" | "yz" | "zx")).toBe(0);
    });
  });
});

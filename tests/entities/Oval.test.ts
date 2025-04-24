import { Oval } from "../../src/entities/Oval";
import { Point } from "../../src/entities/Point";

describe("Oval", () => {
  describe("calculateArea", () => {
    it("должен правильно вычислять площадь овала", () => {
      const point1 = new Point(0, 0);
      const point2 = new Point(4, 2);
      const oval = new Oval("1", "Test Oval", point1, point2);
      expect(oval.calculateArea()).toBeCloseTo(6.2832, 4); // Площадь = π * a * b
    });
  });

  describe("calculatePerimeter", () => {
    it("должен правильно вычислять периметр овала (приближенно)", () => {
      const point1 = new Point(0, 0);
      const point2 = new Point(4, 2);
      const oval = new Oval("1", "Test Oval", point1, point2);
      expect(oval.calculatePerimeter()).toBeCloseTo(9.6884, 4); // Формула Рамануджана
    });
  });

  describe("intersectsOneAxis", () => {
    it("должен возвращать true, если овал пересекает только одну ось координат", () => {
      const point1 = new Point(-1, -1);
      const point2 = new Point(1, 3);
      const oval = new Oval("1", "Test Oval", point1, point2);
      expect(oval.intersectsOneAxis(1)).toBe(true);
    });

    it("должен возвращать false, если овал пересекает обе оси координат", () => {
      const point1 = new Point(-2, -2);
      const point2 = new Point(2, 2);
      const oval = new Oval("1", "Test Oval", point1, point2);
      expect(oval.intersectsOneAxis(1)).toBe(false);
    });
  });

  describe("isCircle", () => {
    it("должен возвращать true, если овал является кругом", () => {
      const point1 = new Point(0, 0);
      const point2 = new Point(2, 2);
      const oval = new Oval("1", "Test Oval", point1, point2);
      expect(oval.isCircle()).toBe(true);
    });

    it("должен возвращать false, если овал не является кругом", () => {
      const point1 = new Point(0, 0);
      const point2 = new Point(4, 2);
      const oval = new Oval("1", "Test Oval", point1, point2);
      expect(oval.isCircle()).toBe(false);
    });
  });
});

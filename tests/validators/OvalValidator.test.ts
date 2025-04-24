import { OvalValidator } from "../../src/validators/OvalValidator";
import { Point } from "../../src/entities/Point";

describe("OvalValidator", () => {
  describe("validatePoints", () => {
    it("должен возвращать true, если точки не лежат на одной линии", () => {
      const point1 = new Point(0, 0);
      const point2 = new Point(1, 1);
      expect(OvalValidator.validatePoints(point1, point2)).toBe(true);
    });

    it("должен возвращать false, если точки лежат на одной вертикальной линии", () => {
      const point1 = new Point(0, 0);
      const point2 = new Point(0, 1);
      expect(OvalValidator.validatePoints(point1, point2)).toBe(false);
    });

    it("должен возвращать false, если точки лежат на одной горизонтальной линии", () => {
      const point1 = new Point(0, 0);
      const point2 = new Point(1, 0);
      expect(OvalValidator.validatePoints(point1, point2)).toBe(false);
    });
  });

  describe("validatePointData", () => {
    it("должен возвращать true для корректных данных точки", () => {
      expect(OvalValidator.validatePointData([1, 2])).toBe(true);
    });

    it("должен возвращать false, если данные содержат некорректные значения", () => {
      expect(OvalValidator.validatePointData([NaN, 2])).toBe(false);
      expect(OvalValidator.validatePointData([1, NaN])).toBe(false);
    });
  });
});

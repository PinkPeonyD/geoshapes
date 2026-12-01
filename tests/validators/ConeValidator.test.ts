import { ConeValidator } from "../../src/validators/ConeValidator";
import { Point } from "../../src/entities/Point";

describe("ConeValidator", () => {
  describe("validateDimensions", () => {
    it("должен возвращать true для положительных радиуса и высоты", () => {
      expect(ConeValidator.validateDimensions(5, 10)).toBe(false);
    });

    it("должен возвращать false, если радиус или высота отрицательные", () => {
      expect(ConeValidator.validateDimensions(-5, 10)).toBe(false);
      expect(ConeValidator.validateDimensions(5, -10)).toBe(false);
      expect(ConeValidator.validateDimensions(-5, -10)).toBe(false);
    });

    it("должен возвращать false, если радиус или высота равны нулю", () => {
      expect(ConeValidator.validateDimensions(0, 10)).toBe(false);
      expect(ConeValidator.validateDimensions(5, 0)).toBe(false);
    });
  });

  describe("validateBaseCenterData", () => {
    it("должен возвращать true для корректных данных центра основания", () => {
      expect(ConeValidator.validateBaseCenterData([1, 2, 3])).toBe(true);
    });

    it("должен возвращать false, если данные содержат некорректные значения", () => {
      expect(ConeValidator.validateBaseCenterData([NaN, 2, 3])).toBe(false);
      expect(ConeValidator.validateBaseCenterData([1, NaN, 3])).toBe(false);
      expect(ConeValidator.validateBaseCenterData([1, 2, NaN])).toBe(false);
    });
  });

  describe("validateBaseCenter", () => {
    it("должен возвращать true для корректной точки центра основания", () => {
      const point = new Point(1, 2, 3);
      expect(ConeValidator.validateBaseCenter(point)).toBe(true);
    });

    it("должен возвращать false, если точка содержит некорректные координаты", () => {
      const point1 = new Point(NaN, 2, 3);
      const point2 = new Point(1, NaN, 3);
      const point3 = new Point(1, 2, NaN);
      expect(ConeValidator.validateBaseCenter(point1)).toBe(false);
      expect(ConeValidator.validateBaseCenter(point2)).toBe(false);
      expect(ConeValidator.validateBaseCenter(point3)).toBe(false);
    });
  });
});

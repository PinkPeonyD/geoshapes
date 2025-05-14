import { Point } from "../entities/Point.js";

export const COORDINATE_PATTERN = /^-?\d+(\.\d+)?$/;
export const POSITIVE_NUMBER_PATTERN = /^[1-9]\d*(\.\d+)?$/;

export class ConeValidator {
  static validateDimensions(radius: number, height: number): boolean {
    return radius > 0 && height > 0;
  }

  static validateBaseCenterData(data: [number, number, number]): boolean {
    const [x, y, z] = data;
    return !isNaN(x) && !isNaN(y) && !isNaN(z);
  }

  static validateBaseCenter(point: Point): boolean {
    return !isNaN(point.x) && !isNaN(point.y) && !isNaN(point.z);
  }
}

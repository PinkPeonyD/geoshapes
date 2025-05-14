import { Point } from "../entities/Point.js";

export const COORDINATE_PATTERN = /^-?\d+(\.\d+)?$/;
export const POSITIVE_NUMBER_PATTERN = /^[1-9]\d*(\.\d+)?$/;

export class OvalValidator {
  static validatePoints(point1: Point, point2: Point): boolean {
    if (point1.x === point2.x || point1.y === point2.y) {
      return false;
    }
    return true;
  }

  static validatePointData(data: [number, number]): boolean {
    const [x, y] = data;
    return !isNaN(x) && !isNaN(y);
  }

  static validateCoordinateString(coordStr: string): boolean {
    return COORDINATE_PATTERN.test(coordStr);
  }

  static validatePositiveNumberString(numStr: string): boolean {
    return POSITIVE_NUMBER_PATTERN.test(numStr);
  }
}

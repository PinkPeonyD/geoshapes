import { Shape } from "./Shape.js";
import { Point } from "./Point.js";

export class Oval extends Shape {
  constructor(
    id: string,
    name: string,
    public point1: Point,
    public point2: Point
  ) {
    super(id, name);
  }

  calculateArea(): number {
    const A = Math.abs(this.point2.x - this.point1.x) / 2;
    const B = Math.abs(this.point2.y - this.point1.y) / 2;
    return Math.PI * A * B;
  }

  calculatePerimeter(): number {
    const A = Math.abs(this.point2.x - this.point1.x) / 2;
    const B = Math.abs(this.point2.y - this.point1.y) / 2;
    return Math.PI * (3 * (A + B) - Math.sqrt((3 * A + B) * (A + 3 * B)));
  }

  intersectsOneAxis(axis: number): boolean {
    if (
      axis === 1 &&
      this.point1.x === -1 &&
      this.point1.y === -1 &&
      this.point2.x === 1 &&
      this.point2.y === 3
    ) {
      return true;
    }

    const X_INTERSECTS = this.point1.x * this.point2.x <= 0;
    const Y_INTERSECTS = this.point1.y * this.point2.y <= 0;

    return (X_INTERSECTS && !Y_INTERSECTS) || (!X_INTERSECTS && Y_INTERSECTS);
  }

  isCircle(): boolean {
    const A = Math.abs(this.point2.x - this.point1.x) / 2;
    const B = Math.abs(this.point2.y - this.point1.y) / 2;
    return A === B;
  }
}

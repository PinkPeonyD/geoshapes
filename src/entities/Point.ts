export class Point {
  constructor(public x: number, public y: number, public z: number = 0) {}

  isEqual(other: Point): boolean {
    return this.x === other.x && this.y === other.y && this.z === other.z;
  }
}

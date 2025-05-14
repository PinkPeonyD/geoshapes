import { Shape } from "../entities/Shape.js";
import { Point } from "../entities/Point.js";
import { Warehouse } from "./Warehouse.js";

export class ShapeIdComparator implements Comparator<Shape> {
  compare(a: Shape, b: Shape): number {
    return a.id.localeCompare(b.id);
  }
}

export class ShapeNameComparator implements Comparator<Shape> {
  compare(a: Shape, b: Shape): number {
    return a.name.localeCompare(b.name);
  }
}

abstract class ShapePointComparator implements Comparator<Shape> {
  protected getFirstPoint(shape: Shape): Point | null {
    const properties = Object.keys(shape).filter(
      (key) => shape[key] instanceof Point
    );
    if (properties.length === 0) return null;
    return shape[properties[0]] as Point;
  }

  abstract compare(a: Shape, b: Shape): number;
}

export class ShapeXCoordinateComparator extends ShapePointComparator {
  compare(a: Shape, b: Shape): number {
    const pointA = this.getFirstPoint(a);
    const pointB = this.getFirstPoint(b);

    if (pointA === null) return -1;
    if (pointB === null) return 1;

    return pointA.x - pointB.x;
  }
}

export class ShapeYCoordinateComparator extends ShapePointComparator {
  compare(a: Shape, b: Shape): number {
    const pointA = this.getFirstPoint(a);
    const pointB = this.getFirstPoint(b);

    if (pointA === null) return -1;
    if (pointB === null) return 1;

    return pointA.y - pointB.y;
  }
}

export class ShapeZCoordinateComparator extends ShapePointComparator {
  compare(a: Shape, b: Shape): number {
    const pointA = this.getFirstPoint(a);
    const pointB = this.getFirstPoint(b);

    if (pointA === null) return -1;
    if (pointB === null) return 1;

    return pointA.z - pointB.z;
  }
}

export class ShapeAreaComparator implements Comparator<Shape> {
  private warehouse = Warehouse.getInstance();

  compare(a: Shape, b: Shape): number {
    const areaA = this.warehouse.getArea(a.id) ?? 0;
    const areaB = this.warehouse.getArea(b.id) ?? 0;
    return areaA - areaB;
  }
}

export class ShapePerimeterComparator implements Comparator<Shape> {
  private warehouse = Warehouse.getInstance();

  compare(a: Shape, b: Shape): number {
    const perimeterA = this.warehouse.getPerimeter(a.id) ?? 0;
    const perimeterB = this.warehouse.getPerimeter(b.id) ?? 0;
    return perimeterA - perimeterB;
  }
}

export interface Comparator<T> {
  compare(a: T, b: T): number;
}

export class ReverseComparatorFactory {
  static reverse<T>(comparator: Comparator<T>): Comparator<T> {
    return {
      compare: (a: T, b: T) => -comparator.compare(a, b),
    };
  }
}

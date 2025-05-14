import { Shape } from "../entities/Shape.js";
import { Point } from "../entities/Point.js";
import { Specification } from "./Repository.js";
import { Warehouse } from "./Warehouse.js";

export class ShapeIdSpecification extends Specification<Shape> {
  constructor(private id: string) {
    super();
  }

  isSatisfiedBy(item: Shape): boolean {
    return item.id === this.id;
  }
}

export class ShapeNameSpecification extends Specification<Shape> {
  constructor(private name: string) {
    super();
  }

  isSatisfiedBy(item: Shape): boolean {
    return item.name.toLowerCase().includes(this.name.toLowerCase());
  }
}

export class FirstQuadrantSpecification extends Specification<Shape> {
  isSatisfiedBy(item: Shape): boolean {
    const properties = Object.keys(item).filter(
      (key) => item[key] instanceof Point
    );

    if (properties.length === 0) return false;

    return properties.every((prop) => {
      const point = item[prop] as Point;
      return point.x > 0 && point.y > 0;
    });
  }
}

export class AreaRangeSpecification extends Specification<Shape> {
  private warehouse: Warehouse;

  constructor(private minArea: number, private maxArea: number) {
    super();
    this.warehouse = Warehouse.getInstance();
  }

  isSatisfiedBy(item: Shape): boolean {
    const area = this.warehouse.getArea(item.id);
    if (area === undefined) return false;
    return area >= this.minArea && area <= this.maxArea;
  }
}

export class PerimeterRangeSpecification extends Specification<Shape> {
  private warehouse: Warehouse;

  constructor(private minPerimeter: number, private maxPerimeter: number) {
    super();
    this.warehouse = Warehouse.getInstance();
  }

  isSatisfiedBy(item: Shape): boolean {
    const perimeter = this.warehouse.getPerimeter(item.id);
    if (perimeter === undefined) return false;
    return perimeter >= this.minPerimeter && perimeter <= this.maxPerimeter;
  }
}

export class VolumeRangeSpecification extends Specification<Shape> {
  private warehouse: Warehouse;

  constructor(private minVolume: number, private maxVolume: number) {
    super();
    this.warehouse = Warehouse.getInstance();
  }

  isSatisfiedBy(item: Shape): boolean {
    const volume = this.warehouse.getVolume(item.id);
    if (volume === undefined) return false;
    return volume >= this.minVolume && volume <= this.maxVolume;
  }
}

export class DistanceFromOriginSpecification extends Specification<Shape> {
  constructor(private minDistance: number, private maxDistance: number) {
    super();
  }

  private getDistanceFromOrigin(point: Point): number {
    return Math.sqrt(point.x ** 2 + point.y ** 2 + point.z ** 2);
  }

  isSatisfiedBy(item: Shape): boolean {
    const properties = Object.keys(item).filter(
      (key) => item[key] instanceof Point
    );

    if (properties.length === 0) return false;

    const totalDistance = properties.reduce((sum, prop) => {
      const point = item[prop] as Point;
      return sum + this.getDistanceFromOrigin(point);
    }, 0);

    const avgDistance = totalDistance / properties.length;

    return avgDistance >= this.minDistance && avgDistance <= this.maxDistance;
  }
}

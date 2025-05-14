import { Shape } from "../entities/Shape.js";
import { Observer, Subject } from "./Observer.js";

interface ShapeMetrics {
  area: number;
  perimeter: number;
  volume?: number;
}

export class Warehouse implements Observer {
  private static instance: Warehouse | null = null;
  private metrics: Map<string, ShapeMetrics> = new Map();

  private constructor() {}

  public static getInstance(): Warehouse {
    if (!Warehouse.instance) {
      Warehouse.instance = new Warehouse();
    }
    return Warehouse.instance;
  }

  public update(subject: Subject): void {
    if (subject instanceof Shape) {
      this.updateMetrics(subject);
    }
  }

  private updateMetrics(shape: Shape): void {
    const metrics: ShapeMetrics = {
      area: shape.calculateArea(),
      perimeter: shape.calculatePerimeter(),
    };

    if (
      "calculateVolume" in shape &&
      typeof shape.calculateVolume === "function"
    ) {
      metrics.volume = shape.calculateVolume();
    }

    this.metrics.set(shape.id, metrics);
  }

  public getMetrics(shapeId: string): ShapeMetrics | undefined {
    return this.metrics.get(shapeId);
  }

  public getArea(shapeId: string): number | undefined {
    return this.metrics.get(shapeId)?.area;
  }

  public getPerimeter(shapeId: string): number | undefined {
    return this.metrics.get(shapeId)?.perimeter;
  }

  public getVolume(shapeId: string): number | undefined {
    return this.metrics.get(shapeId)?.volume;
  }

  public getAllShapeIds(): string[] {
    return Array.from(this.metrics.keys());
  }

  public clear(): void {
    this.metrics.clear();
  }
}

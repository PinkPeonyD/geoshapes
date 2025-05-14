import { Shape } from "../entities/Shape.js";
import { IRepository, ISpecification } from "./Repository.js";
import { Warehouse } from "./Warehouse.js";

export class ShapeRepository implements IRepository<Shape> {
  private items: Shape[] = [];
  private warehouse: Warehouse = Warehouse.getInstance();

  constructor() {}

  add(item: Shape): void {
    if (this.getById(item.id)) {
      throw new Error(
        `Shape with id ${item.id} already exists in the repository`
      );
    }

    this.items.push(item);
    item.attach(this.warehouse);
    item.notify();
  }

  remove(id: string): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.items[index].detach(this.warehouse);
      this.items.splice(index, 1);
    }
  }

  getById(id: string): Shape | undefined {
    return this.items.find((item) => item.id === id);
  }

  getAll(): Shape[] {
    return [...this.items];
  }

  query(specification: ISpecification<Shape>): Shape[] {
    return this.items.filter((item) => specification.isSatisfiedBy(item));
  }

  sort(comparator: (a: Shape, b: Shape) => number): Shape[] {
    return [...this.items].sort(comparator);
  }

  clear(): void {
    this.items.forEach((item) => item.detach(this.warehouse));
    this.items = [];
  }
}

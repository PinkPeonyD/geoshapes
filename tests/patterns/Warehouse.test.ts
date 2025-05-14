import { Shape } from "../../src/entities/Shape.js";
import { Point } from "../../src/entities/Point.js";
import { Warehouse } from "../../src/patterns/Warehouse.js";

class TestShape extends Shape {
  private _testValue: number;

  constructor(id: string, name: string, testValue: number = 10) {
    super(id, name);
    this._testValue = testValue;
  }

  calculateArea(): number {
    return this._testValue;
  }

  calculatePerimeter(): number {
    return this._testValue * 2;
  }

  calculateVolume(): number {
    return this._testValue * 3;
  }

  set testValue(value: number) {
    this._testValue = value;
    this.notify();
  }

  get testValue(): number {
    return this._testValue;
  }
}

describe("Warehouse", () => {
  let warehouse: Warehouse;
  let shape1: TestShape;
  let shape2: TestShape;

  beforeEach(() => {
    warehouse = Warehouse.getInstance();
    warehouse.clear();

    shape1 = new TestShape("001", "Test Shape 1", 10);
    shape2 = new TestShape("002", "Test Shape 2", 20);

    shape1.attach(warehouse);
    shape2.attach(warehouse);

    shape1.notify();
    shape2.notify();
  });

  test("should be a Singleton", () => {
    const anotherWarehouse = Warehouse.getInstance();
    expect(warehouse).toBe(anotherWarehouse);
  });

  test("should store shape metrics", () => {
    expect(warehouse.getArea("001")).toBe(10);
    expect(warehouse.getPerimeter("001")).toBe(20);
    expect(warehouse.getVolume("001")).toBe(30);

    expect(warehouse.getArea("002")).toBe(20);
    expect(warehouse.getPerimeter("002")).toBe(40);
    expect(warehouse.getVolume("002")).toBe(60);
  });

  test("should update metrics when shape changes (Observer pattern)", () => {
    shape1.testValue = 30;

    expect(warehouse.getArea("001")).toBe(30);
    expect(warehouse.getPerimeter("001")).toBe(60);
    expect(warehouse.getVolume("001")).toBe(90);

    expect(warehouse.getArea("002")).toBe(20);
    expect(warehouse.getPerimeter("002")).toBe(40);
    expect(warehouse.getVolume("002")).toBe(60);
  });

  test("should not update metrics after detach", () => {
    shape1.detach(warehouse);

    shape1.testValue = 50;

    expect(warehouse.getArea("001")).toBe(10);
    expect(warehouse.getPerimeter("001")).toBe(20);
    expect(warehouse.getVolume("001")).toBe(30);
  });

  test("should clear all metrics", () => {
    warehouse.clear();

    expect(warehouse.getArea("001")).toBeUndefined();
    expect(warehouse.getPerimeter("001")).toBeUndefined();
    expect(warehouse.getVolume("001")).toBeUndefined();

    expect(warehouse.getArea("002")).toBeUndefined();
    expect(warehouse.getPerimeter("002")).toBeUndefined();
    expect(warehouse.getVolume("002")).toBeUndefined();
  });

  test("should return all shape ids", () => {
    const ids = warehouse.getAllShapeIds();
    expect(ids).toHaveLength(2);
    expect(ids).toContain("001");
    expect(ids).toContain("002");
  });
});

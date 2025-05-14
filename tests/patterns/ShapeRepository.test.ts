import { Shape } from "../../src/entities/Shape.js";
import { Point } from "../../src/entities/Point.js";
import { Oval } from "../../src/entities/Oval.js";
import { ShapeRepository } from "../../src/patterns/ShapeRepository.js";
import { Warehouse } from "../../src/patterns/Warehouse.js";
import {
  ShapeIdSpecification,
  ShapeNameSpecification,
  FirstQuadrantSpecification,
  AreaRangeSpecification,
} from "../../src/patterns/ShapeSpecifications.js";
import {
  ShapeIdComparator,
  ShapeNameComparator,
} from "../../src/patterns/ShapeComparators.js";

class TestShape extends Shape {
  constructor(id: string, name: string, public point: Point) {
    super(id, name);
  }

  calculateArea(): number {
    return 10;
  }

  calculatePerimeter(): number {
    return 20;
  }
}

describe("ShapeRepository", () => {
  let repository: ShapeRepository;
  let warehouse: Warehouse;
  let shape1: Shape;
  let shape2: Shape;
  let shape3: Shape;

  beforeEach(() => {
    warehouse = Warehouse.getInstance();
    warehouse.clear();

    repository = new ShapeRepository();

    shape1 = new TestShape("001", "Test Shape 1", new Point(1, 1));
    shape2 = new TestShape("002", "Test Shape 2", new Point(-1, -1));
    shape3 = new Oval("003", "Test Oval", new Point(2, 2), new Point(4, 4));

    repository.add(shape1);
    repository.add(shape2);
    repository.add(shape3);
  });

  test("should add shapes to repository", () => {
    const shapes = repository.getAll();
    expect(shapes.length).toBe(3);
    expect(shapes).toContain(shape1);
    expect(shapes).toContain(shape2);
    expect(shapes).toContain(shape3);
  });

  test("should remove shape by id", () => {
    repository.remove("001");
    const shapes = repository.getAll();
    expect(shapes.length).toBe(2);
    expect(shapes).not.toContain(shape1);
    expect(shapes).toContain(shape2);
    expect(shapes).toContain(shape3);
  });

  test("should get shape by id", () => {
    const foundShape = repository.getById("002");
    expect(foundShape).toBe(shape2);
  });

  test("should return undefined for non-existent id", () => {
    const foundShape = repository.getById("999");
    expect(foundShape).toBeUndefined();
  });

  test("should query shapes by id specification", () => {
    const idSpec = new ShapeIdSpecification("001");
    const result = repository.query(idSpec);
    expect(result.length).toBe(1);
    expect(result[0]).toBe(shape1);
  });

  test("should query shapes by name specification", () => {
    const nameSpec = new ShapeNameSpecification("Oval");
    const result = repository.query(nameSpec);
    expect(result.length).toBe(1);
    expect(result[0]).toBe(shape3);
  });

  test("should query shapes by first quadrant specification", () => {
    const quadrantSpec = new FirstQuadrantSpecification();
    const result = repository.query(quadrantSpec);
    expect(result.length).toBe(2);
    expect(result).toContain(shape1);
    expect(result).toContain(shape3);
    expect(result).not.toContain(shape2);
  });

  test("should query shapes by area range specification", () => {
    const areaSpec = new AreaRangeSpecification(5, 15);
    const result = repository.query(areaSpec);
    expect(result.length).toBe(2);
    expect(result).toContain(shape1);
    expect(result).toContain(shape2);
  });

  test("should combine specifications with AND", () => {
    const nameSpec = new ShapeNameSpecification("Shape 1");
    const quadrantSpec = new FirstQuadrantSpecification();
    const combinedSpec = nameSpec.and(quadrantSpec);

    const result = repository.query(combinedSpec);
    expect(result.length).toBe(1);
    expect(result[0]).toBe(shape1);
  });

  test("should sort shapes by id", () => {
    const idComparator = new ShapeIdComparator();
    const sortedShapes = repository.sort(
      idComparator.compare.bind(idComparator)
    );

    expect(sortedShapes[0]).toBe(shape1);
    expect(sortedShapes[1]).toBe(shape2);
    expect(sortedShapes[2]).toBe(shape3);
  });

  test("should sort shapes by name", () => {
    const nameComparator = new ShapeNameComparator();
    const sortedShapes = repository.sort(
      nameComparator.compare.bind(nameComparator)
    );

    expect(sortedShapes[0]).toBe(shape3);
    expect(sortedShapes[1]).toBe(shape1);
    expect(sortedShapes[2]).toBe(shape2);
  });
});

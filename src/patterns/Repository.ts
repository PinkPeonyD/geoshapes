import { Shape } from "../entities/Shape.js";

export interface ISpecification<T> {
  isSatisfiedBy(item: T): boolean;

  and(specification: ISpecification<T>): ISpecification<T>;
  or(specification: ISpecification<T>): ISpecification<T>;
  not(): ISpecification<T>;
}

export abstract class Specification<T> implements ISpecification<T> {
  abstract isSatisfiedBy(item: T): boolean;

  and(specification: ISpecification<T>): ISpecification<T> {
    return new AndSpecification<T>(this, specification);
  }

  or(specification: ISpecification<T>): ISpecification<T> {
    return new OrSpecification<T>(this, specification);
  }

  not(): ISpecification<T> {
    return new NotSpecification<T>(this);
  }
}

class AndSpecification<T> extends Specification<T> {
  constructor(
    private left: ISpecification<T>,
    private right: ISpecification<T>
  ) {
    super();
  }

  isSatisfiedBy(item: T): boolean {
    return this.left.isSatisfiedBy(item) && this.right.isSatisfiedBy(item);
  }
}

class OrSpecification<T> extends Specification<T> {
  constructor(
    private left: ISpecification<T>,
    private right: ISpecification<T>
  ) {
    super();
  }

  isSatisfiedBy(item: T): boolean {
    return this.left.isSatisfiedBy(item) || this.right.isSatisfiedBy(item);
  }
}

class NotSpecification<T> extends Specification<T> {
  constructor(private specification: ISpecification<T>) {
    super();
  }

  isSatisfiedBy(item: T): boolean {
    return !this.specification.isSatisfiedBy(item);
  }
}

export interface IRepository<T> {
  add(item: T): void;

  remove(id: string): void;

  getById(id: string): T | undefined;

  getAll(): T[];

  query(specification: ISpecification<T>): T[];

  sort(comparator: (a: T, b: T) => number): T[];
}

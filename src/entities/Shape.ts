import { Subject } from "../patterns/Observer.js";

export abstract class Shape extends Subject {
  [key: string]: any;

  constructor(public id: string, public name: string) {
    super();
  }

  abstract calculateArea(): number;

  abstract calculatePerimeter(): number;
}

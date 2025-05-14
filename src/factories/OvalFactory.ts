import { Oval } from "../entities/Oval.js";
import { Point } from "../entities/Point.js";

export class OvalFactory {
  static createOval(
    id: string,
    name: string,
    point1Data: [number, number],
    point2Data: [number, number]
  ): Oval {
    const point1 = new Point(point1Data[0], point1Data[1]);
    const point2 = new Point(point2Data[0], point2Data[1]);

    return new Oval(id, name, point1, point2);
  }
}

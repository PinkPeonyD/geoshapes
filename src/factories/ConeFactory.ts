import { Cone } from "../entities/Cone.js";
import { Point } from "../entities/Point.js";

export class ConeFactory {
  static createCone(
    id: string,
    name: string,
    baseCenterData: [number, number, number],
    radius: number,
    height: number
  ): Cone {
    const baseCenter = new Point(
      baseCenterData[0],
      baseCenterData[1],
      baseCenterData[2]
    );

    return new Cone(id, name, baseCenter, radius, height);
  }
}

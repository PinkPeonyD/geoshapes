import { Cone } from "../entities/Cone.js";
import { Point } from "../entities/Point.js";

// Фабрика для создания объектов класса Cone (паттерн Factory Method)
export class ConeFactory {
  // Создает новый экземпляр конуса на основе переданных данных центра, радиуса и высоты
  static createCone(
    id: string,
    name: string,
    baseCenterData: [number, number, number],
    radius: number,
    height: number
  ): Cone {
    // Создаем точку центра основания из переданных координат
    const baseCenter = new Point(
      baseCenterData[0],
      baseCenterData[1],
      baseCenterData[2]
    );

    // Возвращаем новый объект Cone с указанными параметрами
    return new Cone(id, name, baseCenter, radius, height);
  }
}

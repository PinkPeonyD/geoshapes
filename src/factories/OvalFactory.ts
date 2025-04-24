import { Oval } from "../entities/Oval.js";
import { Point } from "../entities/Point.js";

// Фабрика для создания объектов класса Oval (паттерн Factory Method)
export class OvalFactory {
  // Создает новый экземпляр овала на основе координат двух точек
  static createOval(
    id: string,
    name: string,
    point1Data: [number, number],
    point2Data: [number, number]
  ): Oval {
    // Создаем точки из переданных данных координат
    const point1 = new Point(point1Data[0], point1Data[1]);
    const point2 = new Point(point2Data[0], point2Data[1]);

    // Возвращаем новый объект Oval с указанными параметрами
    return new Oval(id, name, point1, point2);
  }
}

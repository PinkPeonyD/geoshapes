import { Point } from "../entities/Point.js";

// Регулярные выражения для валидации входных данных
// Шаблон для проверки корректности числовых координат (целые и дробные числа)
export const COORDINATE_PATTERN = /^-?\d+(\.\d+)?$/;
// Шаблон для проверки положительных чисел (больше нуля)
export const POSITIVE_NUMBER_PATTERN = /^[1-9]\d*(\.\d+)?$/;

// Класс-валидатор для проверки данных овала
export class OvalValidator {
  // Проверяет корректность двух точек для определения овала
  static validatePoints(point1: Point, point2: Point): boolean {
    // Проверяем, что точки не лежат на одной вертикальной или горизонтальной линии
    if (point1.x === point2.x || point1.y === point2.y) {
      return false; // Точки не могут лежать на одной линии, параллельной осям координат
    }
    return true;
  }

  // Проверяет, что данные для создания точек корректны (являются числами)
  static validatePointData(data: [number, number]): boolean {
    const [x, y] = data;
    return !isNaN(x) && !isNaN(y); // Проверяем, что координаты являются числами
  }

  // Проверяет, соответствует ли строка с координатой формату числа
  static validateCoordinateString(coordStr: string): boolean {
    return COORDINATE_PATTERN.test(coordStr);
  }

  // Проверяет, соответствует ли строка формату положительного числа
  static validatePositiveNumberString(numStr: string): boolean {
    return POSITIVE_NUMBER_PATTERN.test(numStr);
  }
}

import { Point } from "../entities/Point.js";

// Регулярные выражения для валидации входных данных
// Шаблон для проверки корректности числовых координат (целые и дробные числа)
export const COORDINATE_PATTERN = /^-?\d+(\.\d+)?$/;
// Шаблон для проверки положительных чисел (больше нуля)
export const POSITIVE_NUMBER_PATTERN = /^[1-9]\d*(\.\d+)?$/;

// Класс-валидатор для проверки данных конуса
export class ConeValidator {
  // Проверяет корректность значений радиуса и высоты конуса
  static validateDimensions(radius: number, height: number): boolean {
    // Радиус и высота должны быть положительными числами
    return radius > 0 && height > 0;
  }

  // Проверяет, что данные для создания точки центра основания корректны
  static validateBaseCenterData(data: [number, number, number]): boolean {
    const [x, y, z] = data;
    return !isNaN(x) && !isNaN(y) && !isNaN(z); // Проверяем, что все три координаты являются числами
  }

  // Проверяет корректность точки центра основания
  static validateBaseCenter(point: Point): boolean {
    return !isNaN(point.x) && !isNaN(point.y) && !isNaN(point.z); // Проверяем, что все координаты точки являются числами
  }
}

// Radius and height must both be positive.

// Абстрактный класс Shape - базовый класс для всех геометрических фигур
export abstract class Shape {
  // Конструктор создает базовую фигуру с идентификатором и названием
  constructor(public id: string, public name: string) {}

  // Абстрактный метод для вычисления площади фигуры
  abstract calculateArea(): number;

  // Абстрактный метод для вычисления периметра фигуры
  abstract calculatePerimeter(): number;
}

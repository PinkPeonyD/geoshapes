// Класс Point - представляет точку в двух- или трехмерном пространстве
export class Point {
  // Создает точку с координатами x, y, z (z по умолчанию равен 0)
  constructor(public x: number, public y: number, public z: number = 0) {}

  // Проверяет, равны ли две точки (совпадают все координаты)
  isEqual(other: Point): boolean {
    return this.x === other.x && this.y === other.y && this.z === other.z;
  }
}

// Coordinates are plain numbers.

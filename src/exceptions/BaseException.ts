// Базовый класс для всех пользовательских исключений в приложении
export class BaseException extends Error {
  // Создает новый экземпляр базового исключения с указанным сообщением
  constructor(message: string) {
    super(message);
    // Устанавливаем имя исключения равным имени класса
    this.name = this.constructor.name;
    // Захватываем стек вызовов для лучшей отладки
    Error.captureStackTrace(this, this.constructor);
  }
}

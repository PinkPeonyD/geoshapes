import { BaseException } from "./BaseException.js";

// Класс исключений для ошибок, связанных с конусами
export class ConeException extends BaseException {
  // Создает исключение для ошибок, связанных с конусами
  constructor(message: string) {
    super(message);
  }
}

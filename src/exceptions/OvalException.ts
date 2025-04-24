import { BaseException } from "./BaseException.js";

// Класс исключений для ошибок, связанных с овалами
export class OvalException extends BaseException {
  // Создает исключение для ошибок, связанных с овалами
  constructor(message: string) {
    super(message);
  }
}

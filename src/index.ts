/**
 * Главный файл приложения - точка входа в программу.
 * Импортирует необходимые модули и запускает основную функцию приложения.
 */
import logger from "./utils/Logger.js";
import { FileReaderService } from "./services/FileReaderService.js";

function main() {
  logger.info("Приложение запущено");

  // Создаем экземпляр FileReaderService для чтения файла figures.txt
  // Файл должен находиться в директории data проекта
  const fileReaderService = new FileReaderService("figures.txt");

  // Читаем и обрабатываем данные из файла с обработкой ошибок
  try {
    fileReaderService.readAndProcessData();
    // Примечание: этот лог дублируется внутри FileReaderService, поэтому можно удалить
    // logger.info("Данные успешно обработаны");
  } catch (error) {
    // Безопасное получение сообщения об ошибке с использованием приведения типов
    logger.error(`Ошибка при обработке данных: ${(error as Error).message}`);
  }
}

// Запуск приложения путем вызова основной функции
main();

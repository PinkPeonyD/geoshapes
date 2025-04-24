import pino from "pino";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

// Создание констант __filename и __dirname для работы с путями в ES модулях
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Настройка пути к файлу логов в директории logs в корне проекта
const logFilePath = path.resolve(__dirname, "../../logs/app.log");

// Настройка и создание логгера с использованием библиотеки pino
const logger = pino({
  transport: {
    targets: [
      {
        target: "pino-pretty", // Модуль для красивого вывода в консоль
        options: { colorize: true }, // Включаем цветное форматирование для консоли
        level: "info", // Минимальный уровень логирования
      },
      {
        target: "pino/file", // Модуль для записи в файл
        options: { destination: logFilePath }, // Путь к файлу логов
        level: "info", // Минимальный уровень логирования
      },
    ],
  },
});

export default logger;

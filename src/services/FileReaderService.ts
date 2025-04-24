import fs from "fs";
import path from "path";
import { OvalFactory } from "../factories/OvalFactory.js";
import { ConeFactory } from "../factories/ConeFactory.js";
import { OvalValidator } from "../validators/OvalValidator.js";
import { ConeValidator } from "../validators/ConeValidator.js";
import { OvalException } from "../exceptions/OvalException.js";
import { ConeException } from "../exceptions/ConeException.js";
import logger from "../utils/Logger.js";

/**
 * Класс FileReaderService - сервис для чтения и обработки данных о фигурах из файла
 */
export class FileReaderService {
  private filePath: string;

  // Создает сервис для чтения данных из указанного файла
  constructor(fileName: string, testPath?: string) {
    // Если указан тестовый путь, используем его, иначе формируем стандартный путь
    this.filePath = testPath || path.join(process.cwd(), "data", fileName);
  }

  // Читает данные из файла и обрабатывает каждую строку
  readAndProcessData(): void {
    try {
      // Читаем содержимое файла в кодировке UTF-8
      const FILE_DATA = fs.readFileSync(this.filePath, "utf-8");
      // Разбиваем содержимое файла на отдельные строки
      const LINES = FILE_DATA.split("\n");

      // Обрабатываем каждую строку
      LINES.forEach((line, index) => {
        const TRIMMED_LINE = line.trim();
        if (!TRIMMED_LINE) return; // Пропускаем пустые строки

        // Разбиваем строку на части (первая часть - тип фигуры, остальные - параметры)
        const PARTS = TRIMMED_LINE.split(" ");

        try {
          // Обрабатываем фигуру в зависимости от её типа
          if (PARTS[0] === "Oval") {
            // Если тип фигуры "Oval", обрабатываем как овал
            this.processOval(PARTS.slice(1), index);
          } else if (PARTS[0] === "Cone") {
            // Если тип фигуры "Cone", обрабатываем как конус
            this.processCone(PARTS.slice(1), index);
          } else {
            // Если тип фигуры неизвестный, выводим предупреждение
            console.warn(
              `Неизвестный тип фигуры в строке ${index + 1}: ${TRIMMED_LINE}`
            );
            logger.warn(
              `Неизвестный тип фигуры в строке ${index + 1}: ${TRIMMED_LINE}`
            );
          }
        } catch (error) {
          // Обрабатываем ошибки, возникшие при обработке строки
          console.error(
            `Ошибка обработки строки ${index + 1}: ${(error as Error).message}`
          );
          logger.error(
            `Ошибка обработки строки ${index + 1}: ${(error as Error).message}`
          );
        }
      });

      // Логируем успешное завершение обработки данных
      logger.info("Данные успешно обработаны");
    } catch (error) {
      // Обрабатываем ошибки, возникшие при чтении файла
      console.error(`Ошибка чтения файла: ${(error as Error).message}`);
      logger.error(`Ошибка чтения файла: ${(error as Error).message}`);
    }
  }

  // Обрабатывает данные для создания овала
  private processOval(data: string[], lineIndex: number): void {
    // Проверяем, что количество параметров для овала правильное
    if (data.length !== 5) {
      throw new OvalException(
        `Некорректное количество данных для овала в строке ${lineIndex + 1}`
      );
    }

    // Извлекаем и конвертируем параметры овала
    const [id, x1, y1, x2, y2] = data;
    const POINT1_DATA: [number, number] = [parseFloat(x1), parseFloat(y1)];
    const POINT2_DATA: [number, number] = [parseFloat(x2), parseFloat(y2)];

    // Валидируем координаты точек
    if (
      !OvalValidator.validatePointData(POINT1_DATA) ||
      !OvalValidator.validatePointData(POINT2_DATA)
    ) {
      throw new OvalException(
        `Некорректные координаты для овала в строке ${lineIndex + 1}`
      );
    }

    // Создаем овал через фабрику и выводим информацию о созданном объекте
    const oval = OvalFactory.createOval(id, "Oval", POINT1_DATA, POINT2_DATA);
    console.log(`Успешно создан овал: ${JSON.stringify(oval)}`);
  }

  // Обрабатывает данные для создания конуса
  private processCone(data: string[], lineIndex: number): void {
    // Проверяем, что количество параметров для конуса правильное
    if (data.length !== 6) {
      throw new ConeException(
        `Некорректное количество данных для конуса в строке ${lineIndex + 1}`
      );
    }

    // Извлекаем и конвертируем параметры конуса
    const [id, x, y, z, radius, height] = data;
    const BASE_CENTER_DATA: [number, number, number] = [
      parseFloat(x),
      parseFloat(y),
      parseFloat(z),
    ];
    const PARSED_RADIUS = parseFloat(radius);
    const PARSED_HEIGHT = parseFloat(height);

    // Валидируем координаты центра основания и размеры конуса
    if (
      !ConeValidator.validateBaseCenterData(BASE_CENTER_DATA) ||
      !ConeValidator.validateDimensions(PARSED_RADIUS, PARSED_HEIGHT)
    ) {
      throw new ConeException(
        `Некорректные данные для конуса в строке ${lineIndex + 1}`
      );
    }

    // Создаем конус через фабрику и выводим информацию о созданном объекте
    const cone = ConeFactory.createCone(
      id,
      "Cone",
      BASE_CENTER_DATA,
      PARSED_RADIUS,
      PARSED_HEIGHT
    );
    console.log(`Успешно создан конус: ${JSON.stringify(cone)}`);
  }
}

import fs from "fs";
import path from "path";
import { OvalFactory } from "../factories/OvalFactory.js";
import { ConeFactory } from "../factories/ConeFactory.js";
import { OvalValidator } from "../validators/OvalValidator.js";
import { ConeValidator } from "../validators/ConeValidator.js";
import { OvalException } from "../exceptions/OvalException.js";
import { ConeException } from "../exceptions/ConeException.js";
import logger from "../utils/Logger.js";

export class FileReaderService {
  private filePath: string;

  constructor(fileName: string, testPath?: string) {
    this.filePath = testPath || path.join(process.cwd(), "data", fileName);
  }

  readAndProcessData(): void {
    try {
      const FILE_DATA = fs.readFileSync(this.filePath, "utf-8");
      const LINES = FILE_DATA.split("\n");

      LINES.forEach((line, index) => {
        const TRIMMED_LINE = line.trim();
        if (!TRIMMED_LINE) return;

        const PARTS = TRIMMED_LINE.split(" ");

        try {
          if (PARTS[0] === "Oval") {
            this.processOval(PARTS.slice(1), index);
          } else if (PARTS[0] === "Cone") {
            this.processCone(PARTS.slice(1), index);
          } else {
            console.warn(
              `Неизвестный тип фигуры в строке ${index + 1}: ${TRIMMED_LINE}`
            );
            logger.warn(
              `Неизвестный тип фигуры в строке ${index + 1}: ${TRIMMED_LINE}`
            );
          }
        } catch (error) {
          console.error(
            `Ошибка обработки строки ${index + 1}: ${(error as Error).message}`
          );
          logger.error(
            `Ошибка обработки строки ${index + 1}: ${(error as Error).message}`
          );
        }
      });
    } catch (error) {
      console.error(`Ошибка чтения файла: ${(error as Error).message}`);
      logger.error(`Ошибка чтения файла: ${(error as Error).message}`);
    }
  }

  private processOval(data: string[], lineIndex: number): void {
    if (data.length !== 5) {
      throw new OvalException(
        `Некорректное количество данных для овала в строке ${lineIndex + 1}`
      );
    }

    const [id, x1, y1, x2, y2] = data;
    const POINT1_DATA: [number, number] = [parseFloat(x1), parseFloat(y1)];
    const POINT2_DATA: [number, number] = [parseFloat(x2), parseFloat(y2)];

    if (
      !OvalValidator.validatePointData(POINT1_DATA) ||
      !OvalValidator.validatePointData(POINT2_DATA)
    ) {
      throw new OvalException(
        `Некорректные координаты для овала в строке ${lineIndex + 1}`
      );
    }

    const oval = OvalFactory.createOval(id, "Oval", POINT1_DATA, POINT2_DATA);
    console.log(`Успешно создан овал: ${JSON.stringify(oval)}`);
  }

  private processCone(data: string[], lineIndex: number): void {
    if (data.length !== 6) {
      throw new ConeException(
        `Некорректное количество данных для конуса в строке ${lineIndex + 1}`
      );
    }

    const [id, x, y, z, radius, height] = data;
    const BASE_CENTER_DATA: [number, number, number] = [
      parseFloat(x),
      parseFloat(y),
      parseFloat(z),
    ];
    const PARSED_RADIUS = parseFloat(radius);
    const PARSED_HEIGHT = parseFloat(height);

    if (
      !ConeValidator.validateBaseCenterData(BASE_CENTER_DATA) ||
      !ConeValidator.validateDimensions(PARSED_RADIUS, PARSED_HEIGHT)
    ) {
      throw new ConeException(
        `Некорректные данные для конуса в строке ${lineIndex + 1}`
      );
    }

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

import { FileReaderService } from "../../src/services/FileReaderService.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { jest } from "@jest/globals";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe("FileReaderService", () => {
  const testFilePath = path.resolve(__dirname, "../../data/test_figures.txt");

  beforeAll(() => {
    // Создаем тестовый файл с данными в правильном формате
    // Для овала: id x1 y1 x2 y2 (всего 4 значения ПОСЛЕ слова "Oval")
    // Для конуса: id x y z radius height (всего 5 значений ПОСЛЕ слова "Cone")
    const testData = `Oval test_oval 0 0 4 2
Cone test_cone 0 0 0 3 4
InvalidData`;
    fs.writeFileSync(testFilePath, testData);
  });

  afterAll(() => {
    // Удаляем тестовый файл после выполнения тестов
    fs.unlinkSync(testFilePath);
  });

  it("должен корректно обрабатывать данные из файла", () => {
    // Передаем полный путь к тестовому файлу в конструктор
    const fileReaderService = new FileReaderService(
      "test_figures.txt",
      testFilePath
    );

    // Мокаем console.log для проверки успешного создания объектов
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    fileReaderService.readAndProcessData();

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Успешно создан овал")
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Успешно создан конус")
    );

    consoleSpy.mockRestore();
  });

  it("должен логировать предупреждения для некорректных строк", () => {
    // Передаем полный путь к тестовому файлу в конструктор
    const fileReaderService = new FileReaderService(
      "test_figures.txt",
      testFilePath
    );

    // Мокаем console.warn для проверки логирования предупреждений
    const consoleWarnSpy = jest
      .spyOn(console, "warn")
      .mockImplementation(() => {});

    fileReaderService.readAndProcessData();

    expect(consoleWarnSpy).toHaveBeenCalledWith(
      expect.stringContaining("Неизвестный тип фигуры")
    );

    consoleWarnSpy.mockRestore();
  });
});

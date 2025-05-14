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
    const testData = `Oval test_oval 0 0 4 2
Cone test_cone 0 0 0 3 4
InvalidData`;
    fs.writeFileSync(testFilePath, testData);
  });

  afterAll(() => {
    fs.unlinkSync(testFilePath);
  });

  it("должен корректно обрабатывать данные из файла", () => {
    const fileReaderService = new FileReaderService(
      "test_figures.txt",
      testFilePath
    );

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
    const fileReaderService = new FileReaderService(
      "test_figures.txt",
      testFilePath
    );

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

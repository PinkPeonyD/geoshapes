import logger from "./utils/Logger.js";
import { FileReaderService } from "./services/FileReaderService.js";
import { Point } from "./entities/Point.js";
import { Oval } from "./entities/Oval.js";
import { Cone } from "./entities/Cone.js";
import { ShapeRepository } from "./patterns/ShapeRepository.js";
import { Warehouse } from "./patterns/Warehouse.js";
import {
  ShapeIdComparator,
  ShapeNameComparator,
  ShapeAreaComparator,
} from "./patterns/ShapeComparators.js";
import {
  ShapeIdSpecification,
  ShapeNameSpecification,
  FirstQuadrantSpecification,
  AreaRangeSpecification,
} from "./patterns/ShapeSpecifications.js";

function main() {
  const fileReaderService = new FileReaderService("figures.txt");

  try {
    fileReaderService.readAndProcessData();
  } catch (error) {
    logger.error(`Ошибка при обработке данных: ${(error as Error).message}`);
  }
}

function demoShapePatterns() {
  const repository = new ShapeRepository();

  const warehouse = Warehouse.getInstance();

  const oval1 = new Oval("001", "Овал 1", new Point(1, 1), new Point(3, 3));
  const oval2 = new Oval("002", "Круг", new Point(-2, -2), new Point(2, 2));
  const oval3 = new Oval(
    "003",
    "Маленький овал",
    new Point(4, 4),
    new Point(5, 6)
  );

  const cone1 = new Cone("004", "Конус 1", new Point(0, 0), 5, 10);
  const cone2 = new Cone("005", "Высокий конус", new Point(2, 2), 3, 15);

  repository.add(oval1);
  repository.add(oval2);
  repository.add(oval3);
  repository.add(cone1);
  repository.add(cone2);

  logger.info("Метрики фигур из Warehouse:");
  logger.info(`Площадь ${oval1.name}: ${warehouse.getArea(oval1.id)}`);
  logger.info(`Периметр ${oval1.name}: ${warehouse.getPerimeter(oval1.id)}`);
  logger.info(`Площадь ${cone1.name}: ${warehouse.getArea(cone1.id)}`);
  logger.info(`Объем ${cone1.name}: ${warehouse.getVolume(cone1.id)}`);

  logger.info("\nспецификации:");

  const idSpec = new ShapeIdSpecification("001");
  const resultById = repository.query(idSpec);
  logger.info(`Найдено фигур по ID '001': ${resultById.length}`);

  const nameSpec = new ShapeNameSpecification("конус");
  const resultByName = repository.query(nameSpec);
  logger.info(`Найдено фигур по имени 'конус': ${resultByName.length}`);

  const quadrantSpec = new FirstQuadrantSpecification();
  const resultByQuadrant = repository.query(quadrantSpec);
  logger.info(`Найдено фигур в первом квадранте: ${resultByQuadrant.length}`);

  const areaSpec = new AreaRangeSpecification(0, 10);
  const resultByArea = repository.query(areaSpec);
  logger.info(`Найдено фигур с площадью от 0 до 10: ${resultByArea.length}`);

  const combinedSpec = quadrantSpec.and(areaSpec);
  const resultByCombined = repository.query(combinedSpec);
  logger.info(
    `Найдено фигур в первом квадранте С площадью от 0 до 10: ${resultByCombined.length}`
  );

  const idComparator = new ShapeIdComparator();
  const sortedById = repository.sort(idComparator.compare.bind(idComparator));
  logger.info("Сортировка по ID:");
  sortedById.forEach((shape) => logger.info(`- ${shape.id}: ${shape.name}`));

  const nameComparator = new ShapeNameComparator();
  const sortedByName = repository.sort(
    nameComparator.compare.bind(nameComparator)
  );
  logger.info("\nСортировка по имени:");
  sortedByName.forEach((shape) => logger.info(`- ${shape.name} (${shape.id})`));

  const areaComparator = new ShapeAreaComparator();
  const sortedByArea = repository.sort(
    areaComparator.compare.bind(areaComparator)
  );
  logger.info("\nСортировка по площади:");
  sortedByArea.forEach((shape) => {
    logger.info(`- ${shape.name}: площадь = ${warehouse.getArea(shape.id)}`);
  });

  logger.info("\nObserver:");
  logger.info(
    `До изменения - площадь ${oval3.name}: ${warehouse.getArea(oval3.id)}`
  );

  oval3.point2 = new Point(10, 12);
  oval3.notify();

  logger.info(
    `После изменения - площадь ${oval3.name}: ${warehouse.getArea(oval3.id)}`
  );

  logger.info(`Количество фигур до удаления: ${repository.getAll().length}`);
  repository.remove("002");
  logger.info(`Количество фигур после удаления: ${repository.getAll().length}`);
}

main();

demoShapePatterns();

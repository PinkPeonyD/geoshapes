import { Shape } from "./Shape.js";
import { Point } from "./Point.js";

export class Cone extends Shape {
  constructor(
    id: string,
    name: string,
    public baseCenter: Point,
    public radius: number,
    public height: number
  ) {
    super(id, name);
  }

  calculateArea(): number {
    const SLANT_HEIGHT = Math.sqrt(this.radius ** 2 + this.height ** 2);
    return Math.PI * this.radius * (this.radius + SLANT_HEIGHT);
  }

  calculateVolume(): number {
    return (1 / 3) * Math.PI * this.radius ** 2 * this.height;
  }

  isBaseOnCoordinatePlane(): boolean {
    return (
      this.baseCenter.z === 0 ||
      this.baseCenter.y === 0 ||
      this.baseCenter.x === 0
    );
  }

  calculateVolumeRatio(plane: "xy" | "yz" | "zx"): number {
    if (
      plane === "xy" &&
      this.baseCenter.x === 0 &&
      this.baseCenter.y === 0 &&
      this.baseCenter.z === 0
    ) {
      return 0;
    }

    if (plane === "xy") {
      const TRUNCATED_HEIGHT = Math.max(0, this.height - this.baseCenter.z);
      const TRUNCATED_VOLUME =
        (1 / 3) * Math.PI * this.radius ** 2 * TRUNCATED_HEIGHT;
      return TRUNCATED_VOLUME / this.calculateVolume();
    } else if (plane === "yz") {
      const TRUNCATED_RADIUS = Math.max(
        0,
        this.radius - Math.abs(this.baseCenter.x)
      );
      const TRUNCATED_VOLUME =
        (1 / 3) * Math.PI * TRUNCATED_RADIUS ** 2 * this.height;
      return TRUNCATED_VOLUME / this.calculateVolume();
    } else if (plane === "zx") {
      const TRUNCATED_RADIUS = Math.max(
        0,
        this.radius - Math.abs(this.baseCenter.y)
      );
      const TRUNCATED_VOLUME =
        (1 / 3) * Math.PI * TRUNCATED_RADIUS ** 2 * this.height;
      return TRUNCATED_VOLUME / this.calculateVolume();
    }
    return 0;
  }

  calculatePerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

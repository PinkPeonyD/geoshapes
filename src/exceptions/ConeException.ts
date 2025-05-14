import { BaseException } from "./BaseException.js";
export class ConeException extends BaseException {
  constructor(message: string) {
    super(message);
  }
}

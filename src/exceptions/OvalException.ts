import { BaseException } from "./BaseException.js";

export class OvalException extends BaseException {
  constructor(message: string) {
    super(message);
  }
}

import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

const MIN_LENGTH = 3;

/**
 * Задание 2. Pipe для валидации query-параметра (@Query).
 * Используется в GET /search?q=... — параметр обязателен, минимальная длина 3.
 */
@Injectable()
export class QueryValidationPipe implements PipeTransform {
  transform(value: any) {
    if (typeof value !== "string" || value.trim().length < MIN_LENGTH) {
      throw new BadRequestException(
        `Параметр "q" обязателен и должен содержать не менее ${MIN_LENGTH} символов`,
      );
    }
    return value.trim();
  }
}

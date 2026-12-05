import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

/**
 * Задание 2. Pipe для валидации параметра маршрута (@Param).
 * Используется в GET /users/:id.
 */
@Injectable()
export class ParamValidationPipe implements PipeTransform {
  transform(value: any) {
    if (value === undefined || value === null || value === "" || Number.isNaN(Number(value))) {
      throw new BadRequestException(
        `Параметр "${value}" должен быть числом`,
      );
    }
    return Number(value);
  }
}

import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { ValidationError } from "class-validator";

/**
 * Задание 3. Метод валидации данных входящего запроса в Pipe
 * с использованием библиотеки class-validator и DTO (POST /users).
 */
@Injectable()
export class ValidateBodyPipe implements PipeTransform {
  async transform(value: any, { metatype }: ArgumentMetadata) {
    if (!metatype || !this.isPlainObject(metatype)) {
      return value;
    }

    const object = plainToInstance(metatype, value);
    const errors = await validate(object);

    if (errors.length > 0) {
      const messages = errors
        .map((error: ValidationError) => Object.values(error.constraints))
        .flat();
      throw new BadRequestException(messages);
    }

    return object;
  }

  private isPlainObject(metatype: any): boolean {
    const types: any[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }
}

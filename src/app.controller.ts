import { Controller, Body, Get, Param, Post, Query } from "@nestjs/common";
import { AppService } from "./app.service";
import { ParamValidationPipe } from "./pipes/param.validation.pipe";
import { QueryValidationPipe } from "./pipes/query.validation.pipe";
import { ValidateBodyPipe } from "./validation/validate-body.pipe";
import { CreateUserDto } from "./dto/create-user.dto";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /** Успешный ответ — демонстрация обёртки { status: "success", data } */
  @Get("ping")
  ping(): string {
    return this.appService.ping();
  }

  /** Задание 2. Валидация параметра маршрута с помощью Pipe (@Param) */
  @Get("users/:id")
  getUserInfo(@Param("id", ParamValidationPipe) id: number): string {
    return this.appService.getUserInfo(id);
  }

  /** Задание 2. Валидация query-параметра с помощью Pipe (@Query) */
  @Get("search")
  search(@Query("q", QueryValidationPipe) q: string): string {
    return this.appService.search(q);
  }

  /** Задание 3. Валидация body через DTO и class-validator */
  @Post("users")
  createUser(@Body(ValidateBodyPipe) body: CreateUserDto): any {
    return this.appService.createUser(body);
  }

  /** Намеренное исключение — демонстрация работы Interceptor и Exception Filter */
  @Get("error")
  getError(): string {
    throw new Error("Намеренная ошибка для демонстрации Exception Filter");
  }
}

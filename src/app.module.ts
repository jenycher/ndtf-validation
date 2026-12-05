import { Module } from "@nestjs/common";
import { APP_FILTER, APP_INTERCEPTOR } from "@nestjs/core";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ResponseInterceptor } from "./interceptors/response.interceptor";
import { AllExceptionsFilter } from "./filters/all-exceptions.filter";

@Module({
  imports: [],
  controllers: [AppController],
  providers: [
    AppService,
    // Задание 1. Interceptor в глобальной области видимости
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
    // Задание 4. Exception Filter в глобальной области видимости
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
  ],
})
export class AppModule {}

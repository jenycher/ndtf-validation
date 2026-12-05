import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from "@nestjs/common";
import { Request, Response } from "express";

/**
 * Задание 4. Exception Filter для формирования унифицированных сообщений об исключениях.
 * Формат ответа: { timestamp, status: "fail", data, code }.
 * Если код ошибки отсутствует в объекте ошибки, по умолчанию code = 500.
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException ? exception.getStatus() : 500;

    let data: any = null;
    let code: any = status;

    if (exception instanceof HttpException) {
      const body = exception.getResponse();
      if (typeof body === "object" && body !== null) {
        const payload = body as any;
        data = payload.data ?? payload.message ?? body;
        // Код ошибки берём из объекта ошибки, при отсутствии — по умолчанию 500
        code = payload.statusCode ?? status;
      } else {
        data = body;
      }
    } else if (exception instanceof Error) {
      data = exception.message;
    }

    response.status(status).json({
      timestamp: new Date().toISOString(),
      status: "fail",
      data,
      code,
    });
  }
}

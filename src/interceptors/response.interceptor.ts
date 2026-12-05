import {
  CallHandler,
  ExecutionContext,
  HttpException,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { Observable, catchError, map, throwError } from "rxjs";

/**
 * Задание 1. Interceptor для перехвата и обработки исключений.
 * Успешный ответ оборачивается в { status: "success", data },
 * ошибочный — в { status: "fail", data }.
 */
@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => ({ status: "success", data })),
      catchError((err) => {
        const status = err?.getStatus?.() ?? 500;
        // Если в исключении есть подробный ответ (например, список ошибок валидации),
        // берём его вместо общего текста "Bad Request Exception"
        const resp = err?.getResponse?.();
        const data =
          resp && typeof resp === "object"
            ? resp.data ?? resp.message
            : err?.message ?? err;
        return throwError(
          new HttpException({ status: "fail", data }, status),
        );
      }),
    );
  }
}

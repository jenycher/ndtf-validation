# ДЗ 2.5 «Валидация и обработка ошибок. Interceptors, pipes»

Решение домашнего задания к занятию «2.5. Валидация и обработка ошибок» (Netology, курс Node.js/NestJS). Проект на NestJS.

## Задание 1. Interceptor
`src/interceptors/response.interceptor.ts` — глобальный (APP_INTERCEPTOR) перехватчик ответов:
- успешный ответ оборачивается в `{ status: "success", data: ... }`;
- при ошибке создаётся структура `{ status: "fail", data: ... }`.

## Задание 2. Pipe для params и query
- `src/pipes/param.validation.pipe.ts` — валидация параметра маршрута (`@Param`), проверяет, что это число (GET /users/:id);
- `src/pipes/query.validation.pipe.ts` — валидация query-параметра (`@Query`), проверяет обязательность и минимальную длину (GET /search?q=...).

## Задание 3. Валидация с class-validator и DTO
- `src/dto/create-user.dto.ts` — DTO с декораторами `@IsString`, `@IsEmail`, `@IsInt`, `@Min`, `@Max`;
- `src/validation/validate-body.pipe.ts` — Pipe, который через `class-validator`/`class-transformer` проверяет корректность body запроса (POST /users) и собирает все ошибки валидации.

## Задание 4. Exception Filter
`src/filters/all-exceptions.filter.ts` — глобальный (APP_FILTER) фильтр исключений, формирует унифицированный ответ:
```json
{
    "timestamp": "2024-01-01T00:00:00.000Z",
    "status": "fail",
    "data": "... сведения об ошибке ...",
    "code": 500
}
```
Если код ошибки отсутствует в объекте ошибки, по умолчанию `code = 500`.

## Запуск
```bash
npm install
npm run start:dev
```
Сервер на порту 3000.

## Демо-эндпоинты
Базовый адрес после запуска: `http://localhost:3000`. Проверить можно, открыв GET-маршруты в браузере и отправив POST-запрос из Postman/Insomnia (или curl).

| Метод | Маршрут | Проверяет |
|---|---|---|
| GET | `http://localhost:3000/ping` | обёртка success (задание 1) |
| GET | `http://localhost:3000/users/1` и `http://localhost:3000/users/abc` | Pipe для params (задание 2) |
| GET | `http://localhost:3000/search?q=rx` и `http://localhost:3000/search` | Pipe для query (задание 2) |
| POST | `http://localhost:3000/users` (валидное и невалидное body) | class-validator + DTO (задание 3) |
| GET | `http://localhost:3000/error` | обёртка fail и Exception Filter (задания 1, 4) |

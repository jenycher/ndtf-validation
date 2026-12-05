import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  ping(): string {
    return "ok";
  }

  getUserInfo(id: number): string {
    return `Информация о пользователе с id = ${id}`;
  }

  search(q: string): string {
    return `Результаты поиска по запросу "${q}"`;
  }

  createUser(body: any): any {
    return { message: "Пользователь создан", user: body };
  }
}

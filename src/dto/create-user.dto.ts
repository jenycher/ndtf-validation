import { IsEmail, IsInt, IsString, Max, Min, MinLength } from "class-validator";

/** Задание 3. DTO с декораторами class-validator для валидации body (POST /users). */
export class CreateUserDto {
  @IsString({ message: "Имя должно быть строкой" })
  @MinLength(2, { message: "Имя должно содержать не менее 2 символов" })
  firstName: string;

  @IsString({ message: "Фамилия должна быть строкой" })
  @MinLength(2, { message: "Фамилия должна содержать не менее 2 символов" })
  lastName: string;

  @IsEmail({}, { message: "Некорректный email" })
  email: string;

  @IsInt({ message: "Возраст должен быть целым числом" })
  @Min(0, { message: "Возраст не может быть отрицательным" })
  @Max(150, { message: "Возраст не может быть больше 150" })
  age: number;
}

import { IsUUID, IsString, IsNotEmpty } from 'class-validator';
import { Exclude } from 'class-transformer';
import { randomUUID } from 'node:crypto';

export interface User {
  id: string;
  login: string;
  password: string;
  version: number;
  createdAt: number;
  updatedAt: number;
}
export interface UpdateUser {
  oldPassword: string;
  newPassword: string;
}
export class UserDto {
  @IsUUID(4)
  id: string;
  @IsString()
  @IsNotEmpty()
  login: string;
  @Exclude()
  @IsString()
  @IsNotEmpty()
  password: string;
  version: number;
  createdAt: number;
  updatedAt: number;
  @Exclude()
  oldPassword: string;
  @Exclude()
  newPassword: string;
  constructor(dto: Partial<User>) {
    Object.assign(this, dto);
  }
}
export class CreateUserDto extends UserDto {
  constructor(dto: Partial<User>) {
    super(dto);
    this.id = randomUUID();
    this.login = dto.login;
    this.password = dto.password;
    this.version = 1;
    this.createdAt = Date.now();
    this.updatedAt = Date.now();
  }
}
export class UpdatePasswordDto {
  @IsString()
  @IsNotEmpty()
  oldPassword: string;
  @IsString()
  @IsNotEmpty()
  newPassword: string;
  constructor(dto: UpdateUser) {
    this.oldPassword = dto.oldPassword;
    this.newPassword = dto.newPassword;
  }
}

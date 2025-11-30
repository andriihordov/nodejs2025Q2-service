import { Injectable } from '@nestjs/common';
import {
  CreateUserDto,
  UpdateUser,
  User,
  UserDto,
  UpdatePasswordDto,
} from 'src/user/user.types';
import { CrudService } from 'src/storage/storage.service';
import { Validator } from 'src/validator/validator.service';
import { Auth } from 'src/auth/auth.service';
import { errorMessages } from 'src/utils/utils';
import { DBEntity } from 'src/storage/storage';

@Injectable()
export class UserService {
  constructor(
    private readonly crud: CrudService,
    private readonly validator: Validator,
    private readonly auth: Auth,
  ) {}
  getAllUsers(entity: DBEntity) {
    const users = this.crud.getAllRecords(entity);
    return users.map((user: User) => new UserDto(user));
  }
  async getUser(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const user = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(user, id);
    return user;
  }
  async createUser(entity: DBEntity, dto: User) {
    await this.validator.validateDto(dto, {
      validationClass: CreateUserDto,
      getMessage: errorMessages.wrongRequest,
    });
    const newUser = new CreateUserDto(dto);
    this.crud.createRecord(entity, newUser);
    return newUser;
  }
  async updateUser(
    entity: DBEntity,
    { id, dto }: { id: string; dto: UpdateUser },
  ) {
    await this.validator.validateParam(id);
    await this.validator.validateDto(dto, {
      validationClass: UpdatePasswordDto,
      getMessage: errorMessages.wrongRequest,
    });
    const user = this.crud.getRecord(entity, id) as User;
    this.validator.checkDBOutput(user, id);
    this.auth.checkUserPermissions({
      password: user.password,
      oldPassword: dto.oldPassword,
    });
    user.password = dto.newPassword;
    user.version += 1;
    user.updatedAt = Date.now();
    this.crud.updateRecord(entity, user);
    return new UserDto(user);
  }
  async deleteUser(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const user = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(user, id);
    this.crud.deleteRecord(entity, id);
  }
}

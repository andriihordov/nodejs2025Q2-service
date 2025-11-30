import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  Delete,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { StatusCodes } from 'http-status-codes';
import { CreateUserDto, UpdatePasswordDto } from 'src/user/user.types';

const userEntity = 'users';
@UseInterceptors(ClassSerializerInterceptor)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @HttpCode(StatusCodes.OK)
  getAllUsers() {
    return this.userService.getAllUsers(userEntity);
  }
  @Get(':id')
  async getUser(@Param('id') id: string) {
    return this.userService.getUser(userEntity, id);
  }
  @Post()
  @HttpCode(StatusCodes.CREATED)
  async createUser(@Body() dto: CreateUserDto) {
    return this.userService.createUser(userEntity, dto);
  }
  @Put(':id')
  async updateUserPassword(
    @Param('id') id: string,
    @Body() dto: UpdatePasswordDto,
  ) {
    return this.userService.updateUser(userEntity, { id, dto });
  }
  @Delete(':id')
  @HttpCode(StatusCodes.NO_CONTENT)
  async deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(userEntity, id);
  }
}

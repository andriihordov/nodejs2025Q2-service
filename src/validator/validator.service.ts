import { validateOrReject } from 'class-validator';
import { httpExceptionThrower } from '../utils/utils';
import { StatusCodes } from 'http-status-codes';
import { Injectable } from '@nestjs/common';
import { ValidationDtoClass } from '../validator/validator.types';
import { ID } from 'src/validator/validator.types';
import { errorMessages } from '../utils/utils';
import { DBRecord } from 'src/storage/storage';

@Injectable()
export class Validator {
  async validateParam<T extends object>(
    param: string,
    validationOptions: {
      validationClass: ValidationDtoClass<T | ID>;
      getMessage: (idName: string) => string;
    } = { validationClass: ID, getMessage: errorMessages.invalidId },
  ) {
    const validateParam = new validationOptions.validationClass(param);
    try {
      await validateOrReject(validateParam);
    } catch (errors) {
      httpExceptionThrower(
        StatusCodes.BAD_REQUEST,
        validationOptions.getMessage(param),
      );
    }
  }
  async validateDto<T extends object>(
    dto: T,
    validationOptions: {
      validationClass: ValidationDtoClass<T>;
      getMessage: () => string;
    },
  ) {
    const { validationClass, getMessage } = validationOptions;
    const obj = new validationClass(dto);
    try {
      await validateOrReject(obj);
    } catch (errors) {
      const message = getMessage();
      const details = errors.map(
        ({ property, constraints }) =>
          `${property}: ${Object.values(constraints).join(', ')}`,
      );
      httpExceptionThrower(StatusCodes.BAD_REQUEST, message, details);
    }
  }
  checkDBOutput(value: DBRecord, param: string) {
    if (!value)
      httpExceptionThrower(
        StatusCodes.NOT_FOUND,
        errorMessages.recordNotExist(param),
      );
  }
  checkFavorite(value: DBRecord, param: string) {
    if (!value)
      httpExceptionThrower(
        StatusCodes.UNPROCESSABLE_ENTITY,
        errorMessages.recordNotExist(param),
      );
  }
}

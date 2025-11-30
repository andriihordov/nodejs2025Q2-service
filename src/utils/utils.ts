import { StatusCodes } from 'http-status-codes';
import { HttpException } from '@nestjs/common';

export const deleteCascade = <T, V>(obj: T, value: V) => {
  Object.entries(obj).forEach(([key, val]): void => {
    if (val) {
      switch (typeof val) {
        case 'object': {
          deleteCascade(val, value);
          break;
        }
        default: {
          if (val === value && key !== 'id') {
            obj[key] = null;
          }
          return;
        }
      }
    }
  });
};
export const httpExceptionThrower = (code: StatusCodes, message: string) => {
  throw new HttpException(message, code);
};
export const errorMessages = {
  invalidId: (idName: string) => `id: '${idName}' is not a valid UUID`,
  recordNotExist: (record: string) => `Record for ${record} does not exist`,
  wrongRequest: (requiredFields: string[]) =>
    `Request body does not contain required fields {${requiredFields.join('; ')}}`,
  accessDenied: (oldPass: string) => `An old password: ${oldPass} is wrong`,
};

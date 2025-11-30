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
export const httpExceptionThrower = (
  code: StatusCodes,
  message: string,
  details = [],
) => {
  throw new HttpException(
    details.length ? { message, details } : { message },
    code,
  );
};
export const errorMessages = {
  invalidId: (idName: string) => `id: '${idName}' is not a valid UUID`,
  recordNotExist: (record: string) =>
    `A record for the id: '${record}' does not exist`,
  wrongRequest: () => `The request body does not contain the required fields`,
  accessDenied: (oldPass: string) =>
    `The old password '${oldPass}' is incorrect`,
};

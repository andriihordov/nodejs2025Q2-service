import { Injectable } from '@nestjs/common';
import { httpExceptionThrower } from 'src/utils/utils';
import { StatusCodes } from 'http-status-codes';
import { errorMessages } from 'src/utils/utils';

@Injectable()
export class Auth {
  checkUserPermissions({ oldPassword, password }) {
    if (oldPassword !== password)
      httpExceptionThrower(
        StatusCodes.FORBIDDEN,
        errorMessages.accessDenied(oldPassword as string),
      );
  }
}

import { Module } from '@nestjs/common';
import { Auth } from './auth.service';

@Module({
  providers: [Auth],
  exports: [Auth],
})
export class AuthModule {}

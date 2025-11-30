import { Module } from '@nestjs/common';
import { Validator } from './validator.service';

@Module({
  providers: [Validator],
  exports: [Validator],
})
export class ValidatorModule {}

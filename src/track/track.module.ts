import { Module } from '@nestjs/common';
import { TrackService } from './track.service';
import { TrackController } from './track.controller';
import { StorageModule } from 'src/storage/storage.module';
import { ValidatorModule } from 'src/validator/validator.module';

@Module({
  imports: [StorageModule, ValidatorModule],
  controllers: [TrackController],
  providers: [TrackService],
})
export class TrackModule {}

import { Module } from '@nestjs/common';
import { AlbumService } from './album.service';
import { StorageModule } from 'src/storage/storage.module';
import { ValidatorModule } from 'src/validator/validator.module';
import { AlbumController } from './album.controller';

@Module({
  controllers: [AlbumController],
  imports: [StorageModule, ValidatorModule],
  providers: [AlbumService],
})
export class AlbumModule {}

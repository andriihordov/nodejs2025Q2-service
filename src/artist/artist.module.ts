import { Module } from '@nestjs/common';
import { ArtistService } from './artist.service';
import { StorageModule } from 'src/storage/storage.module';
import { ValidatorModule } from 'src/validator/validator.module';
import { ArtistController } from './artist.controller';

@Module({
  controllers: [ArtistController],
  imports: [StorageModule, ValidatorModule],
  providers: [ArtistService],
})
export class ArtistModule {}

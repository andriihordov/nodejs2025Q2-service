import { Module } from '@nestjs/common';
import { FavoritesController } from './favorites.controller';
import { FavoritesService } from './favorites.service';
import { StorageModule } from 'src/storage/storage.module';
import { ValidatorModule } from 'src/validator/validator.module';

@Module({
  imports: [StorageModule, ValidatorModule],
  controllers: [FavoritesController],
  providers: [FavoritesService],
})
export class FavoritesModule {}

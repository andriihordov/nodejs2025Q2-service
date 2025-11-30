import { Module } from '@nestjs/common';
import { commonStorage, favoritesStorage } from 'src/storage/storage';
import { CrudService, FavoritesCrudService } from './storage.service';

@Module({
  providers: [
    { provide: 'COMMON_STORAGE', useValue: commonStorage },
    CrudService,
    { provide: 'FAVORITES_STORAGE', useValue: favoritesStorage },
    FavoritesCrudService,
  ],
  exports: [CrudService, FavoritesCrudService],
})
export class StorageModule {}

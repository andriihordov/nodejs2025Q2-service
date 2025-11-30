import { Injectable } from '@nestjs/common';
import { Validator } from 'src/validator/validator.service';
import { CrudService, FavoritesCrudService } from 'src/storage/storage.service';
import { DBEntity } from 'src/storage/storage';
import { ResolvedFavorites } from './favorites.types';

@Injectable()
export class FavoritesService {
  constructor(
    private readonly validator: Validator,
    private readonly crud: CrudService,
    private readonly crudFavorite: FavoritesCrudService,
  ) {}
  async addFavorite(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const record = this.crud.getRecord(entity, id);
    this.validator.checkFavorite(record, id);
    this.crudFavorite.createRecord(entity, id);
  }
  async deleteFavorite(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const record = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(record, id);
    this.crudFavorite.deleteRecord(entity, id);
  }
  getAllFavorites(): ResolvedFavorites {
    const favorites = this.crudFavorite.getAllRecords();
    const favs: ResolvedFavorites = { artists: [], albums: [], tracks: [] };
    const favoritesResolved = Object.entries(favorites).reduce(
      (acc, [key, favorite]) => {
        acc[key] = (favorite as []).map(
          (id) => this.crud.getRecord(key as DBEntity, id) ?? [],
        );
        return acc;
      },
      favs,
    );
    return favoritesResolved;
  }
}

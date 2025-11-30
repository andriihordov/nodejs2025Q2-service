import { Injectable, Inject } from '@nestjs/common';
import { Favorites } from 'src/favs/favorites.types';
import { Storage, ExtendedStorage } from 'src/storage/storage';
import { DBEntity, DBRecord } from 'src/storage/storage';

@Injectable()
export class CrudService {
  constructor(
    @Inject('COMMON_STORAGE') private readonly storage: ExtendedStorage,
  ) {}
  getAllRecords(entity: DBEntity): Array<DBRecord> {
    return this.storage.getAllRecords(entity);
  }
  createRecord(entity: DBEntity, record: DBRecord) {
    return this.storage.addRecord(entity, record);
  }
  getRecord(entity: DBEntity, id: string): DBRecord {
    return this.storage.getRecord(entity, id) as DBRecord;
  }
  updateRecord(entity: DBEntity, record: DBRecord) {
    this.storage.updateRecord(entity, record);
  }
  deleteRecord(entity: DBEntity, id: string, cascade = false) {
    this.storage.deleteRecord(entity, id, cascade);
  }
}
@Injectable()
export class FavoritesCrudService {
  constructor(@Inject('FAVORITES_STORAGE') private readonly storage: Storage) {}
  getAllRecords(): Favorites {
    return this.storage.getAllRecords();
  }
  createRecord(entity: DBEntity, record: string) {
    this.storage.addRecord(entity, record);
  }
  deleteRecord(entity: DBEntity, id: string) {
    this.storage.deleteRecord(entity, id);
  }
}

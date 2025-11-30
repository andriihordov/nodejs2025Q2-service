import { User } from '../user/user.types';
import { Artist } from '../artist/artist.types';
import { Track } from '../track/track.types';
import { Album } from '../album/album.types';
import { deleteCascade } from '../utils/utils';

export type Record = Artist | User | Album | Track;
export type DBEntity = 'users' | 'artists' | 'albums' | 'tracks';

export class Storage {
  #storage: {} = {};
  #indexes: {} = {};
  constructor(...storages: string[]) {
    storages.forEach((storage) => {
      this.#storage[storage] = [];
      this.#indexes[storage] = {};
    });
  }
  getStorage() {
    return this.#storage;
  }
  getIndex(entity: DBEntity) {
    return this.#indexes[entity];
  }
  addRecord(entity: DBEntity, record: Record | string) {
    const storage = this.getStorage();
    const storageIndex = this.getIndex(entity);
    storage[entity].push(record);
    const storageLength = storage[entity].length;
    if (typeof record === 'object') {
      storageIndex[record.id] = storageLength - 1;
    } else {
      storageIndex[record] = storageLength - 1;
    }
  }
  deleteRecord(entity: DBEntity, idRecord: string, cascade = false) {
    const newEntity = [];
    const storage = this.getStorage();
    const storageIndex = this.getIndex(entity);
    const recordIndex = storageIndex[idRecord];
    if (cascade) {
      deleteCascade(storage, idRecord);
    }
    for (let [index, value] of storage[entity].entries()) {
      if (index === recordIndex) {
        delete storageIndex[idRecord];
      } else {
        newEntity.push(value);
        if (typeof value === 'object') {
          storageIndex[value.id] = index;
        } else {
          storageIndex[value] = index;
        }
      }
    }
    storage[entity] = newEntity;
  }
  getAllRecords(entity = '') {
    const storage = this.getStorage();
    return entity ? storage[entity] : storage;
  }
}

export class ExtendedStorage extends Storage {
  constructor(...storages: string[]) {
    super(...storages);
  }
  getRecord(entity: DBEntity, idRecord: string) {
    const storage = this.getStorage();
    const storageIndex = this.getIndex(entity);
    const recordIndex = storageIndex[idRecord];
    return storage[entity][recordIndex] ?? null;
  }
  updateRecord(entity: DBEntity, record: Record) {
    const storage = this.getStorage();
    const recordIndex = this.getIndex(entity);
    storage[entity][recordIndex[record.id]] = record;
  }
}
export const commonStorage = new ExtendedStorage(
  'users',
  'artists',
  'albums',
  'tracks',
);
export const favoritesStorage = new Storage('artists', 'albums', 'tracks');

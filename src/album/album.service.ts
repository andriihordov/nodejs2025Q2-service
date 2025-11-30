import { CrudService } from 'src/storage/storage.service';
import { Injectable } from '@nestjs/common';
import { Validator } from 'src/validator/validator.service';
import { Album, CreateAlbumDto } from './album.types';
import { errorMessages } from 'src/utils/utils';
import { DBEntity } from 'src/storage/storage';

@Injectable()
export class AlbumService {
  constructor(
    private readonly crud: CrudService,
    private readonly validator: Validator,
  ) {}
  getAllAlbums(entity: DBEntity) {
    const albums = this.crud.getAllRecords(entity);
    return albums;
  }
  async getAlbum(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const album = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(album, id);
    return album;
  }
  async createAlbum(entity: DBEntity, dto: Album): Promise<Album> {
    await this.validator.validateDto(dto, {
      validationClass: CreateAlbumDto,
      getMessage: errorMessages.wrongRequest,
    });
    const newAlbum = new CreateAlbumDto(dto);
    this.crud.createRecord(entity, newAlbum);
    return newAlbum;
  }
  async updateAlbum(
    entity: DBEntity,
    { id, dto }: { id: string; dto: Album },
  ): Promise<Album> {
    await this.validator.validateParam(id);
    await this.validator.validateDto(dto, {
      validationClass: CreateAlbumDto,
      getMessage: errorMessages.wrongRequest,
    });
    const album = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(album, id);
    const updatedAlbum = { ...album, ...dto };
    this.crud.updateRecord(entity, updatedAlbum);
    return updatedAlbum;
  }
  async deleteAlbum(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const album = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(album, id);
    this.crud.deleteRecord(entity, id, true);
  }
}

import { Injectable } from '@nestjs/common';
import { CrudService } from 'src/storage/storage.service';
import { Validator } from 'src/validator/validator.service';
import { CreateArtistDto, Artist } from './artist.types';
import { errorMessages } from 'src/utils/utils';
import { DBEntity } from 'src/storage/storage';

@Injectable()
export class ArtistService {
  constructor(
    private readonly crud: CrudService,
    private readonly validator: Validator,
  ) {}
  getAllArtists(entity: DBEntity) {
    const artists = this.crud.getAllRecords(entity);
    return artists;
  }
  async getArtist(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const artist = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(artist, id);
    return artist;
  }
  async createArtist(entity: DBEntity, dto: Artist) {
    await this.validator.validateDto(dto, {
      validationClass: CreateArtistDto,
      getMessage: errorMessages.wrongRequest,
    });
    const newArtist = new CreateArtistDto(dto);
    this.crud.createRecord(entity, newArtist);
    return newArtist;
  }
  async updateArtist(
    entity: DBEntity,
    { id, dto }: { id: string; dto: Artist },
  ) {
    await this.validator.validateParam(id);
    await this.validator.validateDto(dto, {
      validationClass: CreateArtistDto,
      getMessage: errorMessages.wrongRequest,
    });
    const artist = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(artist, id);
    const updatedArtist: Artist = { ...artist, ...dto };
    this.crud.updateRecord(entity, updatedArtist);
    return updatedArtist;
  }
  async deleteArtist(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const artist = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(artist, id);
    this.crud.deleteRecord(entity, id, true);
  }
}

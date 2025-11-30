import { CrudService } from 'src/storage/storage.service';
import { Injectable } from '@nestjs/common';
import { Validator } from 'src/validator/validator.service';
import { CreateTrackDto, Track } from './track.types';
import { errorMessages } from 'src/utils/utils';
import { DBEntity } from 'src/storage/storage';

@Injectable()
export class TrackService {
  constructor(
    private readonly crud: CrudService,
    private readonly validator: Validator,
  ) {}
  getAllTracks(entity: DBEntity) {
    const tracks = this.crud.getAllRecords(entity);
    return tracks;
  }
  async getTrack(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const track = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(track, id);
    return track;
  }
  async createTrack(entity: DBEntity, dto: Track) {
    await this.validator.validateDto(dto, {
      validationClass: CreateTrackDto,
      getMessage: errorMessages.wrongRequest,
    });
    const newTrack = new CreateTrackDto(dto);
    this.crud.createRecord(entity, newTrack);
    return newTrack;
  }
  async updateTrack(entity: DBEntity, { id, dto }: { id: string; dto: Track }) {
    await this.validator.validateParam(id);
    await this.validator.validateDto(dto, {
      validationClass: CreateTrackDto,
      getMessage: errorMessages.wrongRequest,
    });
    const track = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(track, id);
    const updatedTrack: Track = { ...track, ...dto };
    this.crud.updateRecord(entity, updatedTrack);
    return updatedTrack;
  }
  async deleteTrack(entity: DBEntity, id: string) {
    await this.validator.validateParam(id);
    const track = this.crud.getRecord(entity, id);
    this.validator.checkDBOutput(track, id);
    this.crud.deleteRecord(entity, id, true);
  }
}

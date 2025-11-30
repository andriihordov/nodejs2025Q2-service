import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  Delete,
} from '@nestjs/common';
import { TrackService } from './track.service';
import { StatusCodes } from 'http-status-codes';
import { CreateTrackDto } from './track.types';

const trackEntity = 'tracks';
@Controller('track')
export class TrackController {
  constructor(private readonly trackService: TrackService) {}

  @Get()
  @HttpCode(StatusCodes.OK)
  getAllTracks() {
    return this.trackService.getAllTracks(trackEntity);
  }
  @Get(':id')
  async getTrack(@Param('id') id: string) {
    return this.trackService.getTrack(trackEntity, id);
  }
  @Post()
  @HttpCode(StatusCodes.CREATED)
  async createTrack(@Body() dto: CreateTrackDto) {
    return this.trackService.createTrack(trackEntity, dto);
  }
  @Put(':id')
  async updateTrack(@Param('id') id: string, @Body() dto: CreateTrackDto) {
    return this.trackService.updateTrack(trackEntity, { id, dto });
  }
  @Delete(':id')
  @HttpCode(StatusCodes.NO_CONTENT)
  async deleteTrack(@Param('id') id: string) {
    return this.trackService.deleteTrack(trackEntity, id);
  }
}

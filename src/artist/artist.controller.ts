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
import { ArtistService } from './artist.service';
import { StatusCodes } from 'http-status-codes';
import { Artist } from './artist.types';

const artistEntity = 'artists';

@Controller('artist')
export class ArtistController {
  constructor(private readonly artistService: ArtistService) {}

  @Get()
  @HttpCode(StatusCodes.OK)
  getAllArtists() {
    return this.artistService.getAllArtists(artistEntity);
  }
  @Get(':id')
  async getArtist(@Param('id') id: string) {
    return this.artistService.getArtist(artistEntity, id);
  }
  @Post()
  @HttpCode(StatusCodes.CREATED)
  async createArtist(@Body() dto: Artist) {
    return this.artistService.createArtist(artistEntity, dto);
  }
  @Put(':id')
  async updateArtist(@Param('id') id: string, @Body() dto: Artist) {
    return this.artistService.updateArtist(artistEntity, { id, dto });
  }
  @Delete(':id')
  @HttpCode(StatusCodes.NO_CONTENT)
  async deleteArtist(@Param('id') id: string) {
    return this.artistService.deleteArtist(artistEntity, id);
  }
}

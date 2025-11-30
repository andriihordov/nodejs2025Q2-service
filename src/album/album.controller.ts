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
import { AlbumService } from './album.service';
import { StatusCodes } from 'http-status-codes';
import { CreateAlbumDto } from './album.types';

const albumEntity = 'albums';

@Controller('album')
export class AlbumController {
  constructor(private readonly albumService: AlbumService) {}

  @Get()
  @HttpCode(StatusCodes.OK)
  getAllAlbums() {
    return this.albumService.getAllAlbums(albumEntity);
  }
  @Get(':id')
  async getAlbum(@Param('id') id: string) {
    return this.albumService.getAlbum(albumEntity, id);
  }
  @Post()
  @HttpCode(StatusCodes.CREATED)
  async createAlbum(@Body() dto: CreateAlbumDto) {
    return this.albumService.createAlbum(albumEntity, dto);
  }
  @Put(':id')
  async updateAlbum(@Param('id') id: string, @Body() dto: CreateAlbumDto) {
    return this.albumService.updateAlbum(albumEntity, { id, dto });
  }
  @Delete(':id')
  @HttpCode(StatusCodes.NO_CONTENT)
  async deleteAlbum(@Param('id') id: string) {
    return this.albumService.deleteAlbum(albumEntity, id);
  }
}

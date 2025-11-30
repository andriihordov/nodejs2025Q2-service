import { Controller, Get, HttpCode, Param, Post, Delete } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { StatusCodes } from 'http-status-codes';
import { ClassSerializerInterceptor, UseInterceptors } from '@nestjs/common';
const artistEntity = 'artists';
const albumEntity = 'albums';
const trackEntity = 'tracks';

@UseInterceptors(ClassSerializerInterceptor)
@Controller('favs')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}
  @Get()
  @HttpCode(StatusCodes.OK)
  getAllFavorites() {
    return this.favoritesService.getAllFavorites();
  }
  @Post('artist/:id')
  async addFavoriteArtist(@Param('id') id: string) {
    return this.favoritesService.addFavorite(artistEntity, id);
  }
  @Post('album/:id')
  async addFavoriteAlbum(@Param('id') id: string) {
    return this.favoritesService.addFavorite(albumEntity, id);
  }
  @Post('track/:id')
  async addFavoriteTrack(@Param('id') id: string) {
    return this.favoritesService.addFavorite(trackEntity, id);
  }
  @Delete('artist/:id')
  @HttpCode(StatusCodes.NO_CONTENT)
  async deleteFavoriteArtist(@Param('id') id: string) {
    return this.favoritesService.deleteFavorite(artistEntity, id);
  }
  @Delete('album/:id')
  @HttpCode(StatusCodes.NO_CONTENT)
  async deleteFavoriteAlbum(@Param('id') id: string) {
    return this.favoritesService.deleteFavorite(albumEntity, id);
  }
  @Delete('track/:id')
  @HttpCode(StatusCodes.NO_CONTENT)
  async deleteFavoriteTrack(@Param('id') id: string) {
    return this.favoritesService.deleteFavorite(trackEntity, id);
  }
}

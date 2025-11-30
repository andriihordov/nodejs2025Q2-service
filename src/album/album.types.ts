import { randomUUID } from 'node:crypto';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export interface Album {
  id: string;
  name: string;
  year: number;
  artistId: string | null;
}
export class AlbumDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsNumber()
  year: number;
  artistId: null;
  constructor(album: Partial<Album>) {
    Object.assign(this, album);
  }
}
export class CreateAlbumDto extends AlbumDto {
  id: string;
  constructor(album: Partial<Album>) {
    super(album);
    this.id = randomUUID();
  }
}

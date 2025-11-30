import { randomUUID } from 'node:crypto';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export interface Artist {
  id: string;
  name: string;
  grammy: boolean;
}
export class ArtistDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsBoolean()
  grammy: boolean;
  constructor(artist: Partial<Artist>) {
    Object.assign(this, artist);
  }
}
export class CreateArtistDto extends ArtistDto {
  id: string;
  constructor(artist: Partial<Artist>) {
    super(artist);
    this.id = randomUUID();
  }
}

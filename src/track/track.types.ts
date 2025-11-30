import { randomUUID } from 'node:crypto';
import {
  IsNotEmpty,
  IsNumber,
  Min,
  IsString,
  isInt,
  IsInt,
} from 'class-validator';

export interface Track {
  id: string;
  name: string;
  artistId: string | null;
  albumId: string | null;
  duration: number;
}
export class TrackDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  artistId: null;
  albumId: null;
  @Min(0)
  @IsInt()
  duration: number;
  constructor(artist: Partial<Track>) {
    Object.assign(this, artist);
  }
}
export class CreateTrackDto extends TrackDto {
  id: string;
  constructor(artist: Partial<Track>) {
    super(artist);
    this.id = randomUUID();
  }
}

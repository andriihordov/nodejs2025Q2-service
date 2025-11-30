import { Artist } from 'src/artist/artist.types';
import { Album } from 'src/album/album.types';
import { Track } from 'src/track/track.types';

export interface Favorites {
  artists: string[];
  albums: string[];
  tracks: string[];
}
export type ResolvedFavorites = {
  artists: Artist[];
  albums: Album[];
  tracks: Track[];
};

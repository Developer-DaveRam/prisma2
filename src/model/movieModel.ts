export interface ActorData {
  actor_name?: string;
  actoImage?: string;
}

export interface CastData {
  actor_data_id: number;
  charector_name: string;
}

export interface CrewData {
  name: string;
  designation: string;
  image: string;
}

export interface Gener {
  name: string;
}

export interface Stream {
  streaming_platform: string;
  image: string;
}

export interface Movie {
  id: number;
  title: string;
  ratting: number;
  cast_data_id: string;
  crew_id: string;
  gener_id: string;
  language_id: string;
  release_date: string;
  description: string;
  country: string;
  thumbnail_image: string;
  trailer_path: string;
  year: string;
  created_at: string;
  updated_at: string;
  streaming_id: string;
  status: number;
  youtube_link: string;
}

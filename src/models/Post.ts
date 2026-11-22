//(RF-02 y Tabla 5 del documento)
export type InstrumentType =
  | 'Guitarra'
  | 'Bajo'
  | 'Piano'
  | 'Batería'
  | 'Voz'
  | 'Violín'
  | 'Otro';

export const INSTRUMENTS: InstrumentType[] = [
  'Guitarra',
  'Bajo',
  'Piano',
  'Batería',
  'Voz',
  'Violín',
  'Otro',
];

export interface Post {
  id: string;
  content: string;
  instrument: InstrumentType | null;
  author: string;
  isOwn: boolean;
  createdAt: string;
  editedAt: string | null;
  hasBeenEdited: boolean;
  likesCount: number;
  likedByMe: boolean;
}
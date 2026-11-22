import type { Post } from '../models/Post';
//(RNF-07 y Tabla 4)
export interface PostRepository {
  getAll(): Promise<Post[]>;
  saveAll(posts: Post[]): Promise<void>;
  resetToSeeds(): Promise<Post[]>;
}
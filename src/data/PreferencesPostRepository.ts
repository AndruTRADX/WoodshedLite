import { Preferences } from '@capacitor/preferences';

import type { Post } from '../models/Post';

import type { PostRepository } from './PostRepository';
import { SEED_POSTS } from './seedPosts';

//(RF-08, RF-09, RNF-06)
const STORAGE_KEY = 'woodshed_lite_posts_v1';

export class PreferencesPostRepository implements PostRepository {
  async getAll(): Promise<Post[]> {
    try {
      const { value } = await Preferences.get({ key: STORAGE_KEY });

      if (!value) {
        return await this.resetToSeeds();
      }

      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) {
        return await this.resetToSeeds();
      }

      return parsed as Post[];
    } catch {
      // RNF-06: Si los datos guardados están corruptos, recarga las publicaciones semilla
      return await this.resetToSeeds();
    }
  }

  async saveAll(posts: Post[]): Promise<void> {
    await Preferences.set({
      key: STORAGE_KEY,
      value: JSON.stringify(posts),
    });
  }

  async resetToSeeds(): Promise<Post[]> {
    const initialPosts = [...SEED_POSTS];
    await this.saveAll(initialPosts);
    return initialPosts;
  }
}

export const postRepository: PostRepository = new PreferencesPostRepository();
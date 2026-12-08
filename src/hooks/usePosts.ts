//(RF-01 a RF-09)
import { useState, useEffect, useCallback } from 'react';

import { postRepository } from '../data/PreferencesPostRepository';
import { triggerLikeFeedback, triggerPublishFeedback } from '../feedback/feedback';
import type { InstrumentType, Post } from '../models/Post';

export function validatePostContent(content: string): { valid: boolean; error: string | null } {
  const trimmed = content.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Escribe qué practicaste hoy (mínimo 1 carácter).' };
  }
  if (content.length > 500) {
    return { valid: false, error: 'El texto no puede superar los 500 caracteres.' };
  }
  return { valid: true, error: null };
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `post-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function usePosts(): {
  posts: Post[];
  loading: boolean;
  reload: () => Promise<void>;
  createPost: (content: string, instrument: InstrumentType | null) => Promise<void>;
  updatePost: (id: string, content: string, instrument: InstrumentType | null) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  toggleLike: (id: string) => Promise<void>;
  getPostById: (id: string) => Post | undefined;
} {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    const data = await postRepository.getAll();
    const sorted = [...data].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    setPosts(sorted);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;

    const initPosts = async () => {
      const data = await postRepository.getAll();
      if (!active) return;
      const sorted = [...data].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setPosts(sorted);
      setLoading(false);
    };

    void initPosts();

    return () => {
      active = false;
    };
  }, []);

  const createPost = async (content: string, instrument: InstrumentType | null): Promise<void> => {
    const newPost: Post = {
      id: generateId(),
      content: content.trim(),
      instrument,
      author: 'Tú',
      isOwn: true,
      createdAt: new Date().toISOString(),
      editedAt: null,
      hasBeenEdited: false,
      likesCount: 0,
      likedByMe: false,
    };

    const updated = [newPost, ...posts];
    setPosts(updated);
    await postRepository.saveAll(updated);
    await triggerPublishFeedback();
  };

  const updatePost = async (
    id: string,
    content: string,
    instrument: InstrumentType | null
  ): Promise<void> => {
    const updated = posts.map((post) => {
      if (post.id === id && post.isOwn) {
        return {
          ...post,
          content: content.trim(),
          instrument,
          editedAt: new Date().toISOString(),
          hasBeenEdited: true,
        };
      }
      return post;
    });

    setPosts(updated);
    await postRepository.saveAll(updated);
  };

  const toggleLike = async (id: string): Promise<void> => {
    let nowLiked = false;

    const updated = posts.map((post) => {
      if (post.id === id) {
        nowLiked = !post.likedByMe;
        return {
          ...post,
          likedByMe: nowLiked,
          likesCount: nowLiked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1),
        };
      }
      return post;
    });

    setPosts(updated);
    await postRepository.saveAll(updated);
    await triggerLikeFeedback(nowLiked);
  };

  const deletePost = async (id: string): Promise<void> => {
    const updated = posts.filter((post) => !(post.id === id && post.isOwn));
    setPosts(updated);
    await postRepository.saveAll(updated);
  };

  const getPostById = (id: string): Post | undefined => {
    return posts.find((p) => p.id === id);
  };

  return {
    posts,
    loading,
    reload: loadPosts,
    createPost,
    updatePost,
    deletePost,
    toggleLike,
    getPostById,
  };
}
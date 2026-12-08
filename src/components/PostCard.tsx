import { IonCard, IonCardContent, IonChip, IonLabel, IonText } from '@ionic/react';
import React from 'react';

import type { Post } from '../models/Post';

import { LikeButton } from './LikeButton';

interface PostCardProps {
  post: Post;
  onOpenDetail: (id: string) => void;
  onToggleLike: (id: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onOpenDetail,
  onToggleLike,
}) => {
  const formattedDate = new Date(post.createdAt).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleLike(post.id);
  };

  return (
    <IonCard
      button
      onClick={() => onOpenDetail(post.id)}
      style={
        post.isOwn
          ? { borderColor: 'rgba(245, 158, 11, 0.35)' }
          : undefined
      }
    >
      <IonCardContent style={{ padding: '14px 16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '0.98rem' }}>{post.author}</strong>
            {post.instrument && (
              <IonChip style={{ margin: 0, height: '24px' }}>
                <IonLabel style={{ fontSize: '0.75rem' }}>{post.instrument}</IonLabel>
              </IonChip>
            )}
          </div>

          <IonText color="medium" style={{ whiteSpace: 'nowrap' }}>
            <small style={{ fontSize: '0.76rem' }}>
              {formattedDate}
              {post.hasBeenEdited ? ' · editado' : ''}
            </small>
          </IonText>
        </div>

        <p
          style={{
            marginTop: '12px',
            marginBottom: '12px',
            lineHeight: 1.45,
            fontSize: '0.95rem',
            whiteSpace: 'pre-line',
          }}
        >
          {post.content}
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <LikeButton
            likesCount={post.likesCount}
            likedByMe={post.likedByMe}
            onToggle={handleLikeClick}
          />
        </div>
      </IonCardContent>
    </IonCard>
  );
};
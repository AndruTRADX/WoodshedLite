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
    <IonCard button onClick={() => onOpenDetail(post.id)}>
      <IonCardContent>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>{post.author}</strong>
            {post.instrument && (
              <IonChip outline style={{ marginLeft: '8px', height: '24px' }}>
                <IonLabel>{post.instrument}</IonLabel>
              </IonChip>
            )}
          </div>
          <IonText color="medium">
            <small>
              {formattedDate}
              {post.hasBeenEdited ? ' · editado' : ''}
            </small>
          </IonText>
        </div>

        <p style={{ marginTop: '10px', marginBottom: '8px' }}>{post.content}</p>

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
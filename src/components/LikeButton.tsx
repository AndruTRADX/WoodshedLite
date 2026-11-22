import { IonButton, IonIcon } from '@ionic/react';
import { heart, heartOutline } from 'ionicons/icons';
import React from 'react';

interface LikeButtonProps {
  likesCount: number;
  likedByMe: boolean;
  onToggle: (e: React.MouseEvent) => void;
}

export const LikeButton: React.FC<LikeButtonProps> = ({
  likesCount,
  likedByMe,
  onToggle,
}) => {
  return (
    <IonButton
      fill="clear"
      size="small"
      onClick={onToggle}
      aria-label={likedByMe ? 'Quitar me gusta' : 'Dar me gusta'}
    >
      <IonIcon
        slot="start"
        icon={likedByMe ? heart : heartOutline}
        color={likedByMe ? 'danger' : 'medium'}
      />
      <span>{likesCount}</span>
    </IonButton>
  );
};
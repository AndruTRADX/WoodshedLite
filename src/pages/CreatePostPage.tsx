import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { PostForm } from '../components/PostForm';
import { usePosts } from '../hooks/usePosts';
import type { InstrumentType } from '../models/Post';


export const CreatePostPage: React.FC = () => {
  const navigate = useNavigate();
  const { createPost } = usePosts();

  const handleCreate = async (content: string, instrument: InstrumentType | null) => {
    await createPost(content, instrument);
    navigate('/feed', {
      replace: true,
      state: { toastMessage: 'Publicación creada' },
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/feed" />
          </IonButtons>
          <IonTitle>Nueva publicación</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <PostForm submitLabel="Publicar" onSubmit={handleCreate} />
      </IonContent>
    </IonPage>
  );
};
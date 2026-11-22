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
import { useNavigate, useParams } from 'react-router-dom';

import { PostForm } from '../components/PostForm';
import { usePosts } from '../hooks/usePosts';
import type { InstrumentType } from '../models/Post';


export const EditPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPostById, updatePost } = usePosts();

  const post = id ? getPostById(id) : undefined;

  const handleUpdate = async (content: string, instrument: InstrumentType | null) => {
    if (!id) return;
    await updatePost(id, content, instrument);
    navigate(`/posts/${id}`, { replace: true });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref={id ? `/posts/${id}` : '/feed'} />
          </IonButtons>
          <IonTitle>Editar publicación</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {post ? (
          <PostForm
            initialContent={post.content}
            initialInstrument={post.instrument}
            submitLabel="Guardar cambios"
            onSubmit={handleUpdate}
          />
        ) : (
          <div className="ion-padding">
            <p>Publicación no encontrada.</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};
import {
  IonAlert,
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonHeader,
  IonLabel,
  IonPage,
  IonText,
  IonTitle,
  IonToast,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { LikeButton } from '../components/LikeButton';
import { usePosts } from '../hooks/usePosts';

export const PostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPostById, reload, toggleLike, deletePost } = usePosts();
  const [showDeleteAlert, setShowDeleteAlert] = useState<boolean>(false);
  const [infoToast, setInfoToast] = useState<string | null>(null);

  useIonViewWillEnter(() => {
    void reload();
  });

  const post = id ? getPostById(id) : undefined;

  if (!post) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref="/feed" />
            </IonButtons>
            <IonTitle>Publicación</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <p>No se encontró la publicación solicitada.</p>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/feed" />
          </IonButtons>
          <IonTitle>Publicación</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard>
          <IonCardContent>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <strong>{post.author}</strong>
              {post.instrument && (
                <IonChip outline>
                  <IonLabel>{post.instrument}</IonLabel>
                </IonChip>
              )}
            </div>

            <IonText color="medium">
              <p style={{ marginTop: '6px', fontSize: '0.85rem' }}>
                Publicado: {new Date(post.createdAt).toLocaleString('es-CO')}
                {post.hasBeenEdited && post.editedAt
                  ? ` · Editado: ${new Date(post.editedAt).toLocaleString('es-CO')}`
                  : ''}
              </p>
            </IonText>

            <p style={{ marginTop: '12px', marginBottom: '16px', fontSize: '1rem' }}>
              {post.content}
            </p>

            <LikeButton
              likesCount={post.likesCount}
              likedByMe={post.likedByMe}
              onToggle={() => toggleLike(post.id)}
            />
          </IonCardContent>
        </IonCard>

        {post.isOwn && (
          <div style={{ display: 'flex', gap: '12px', padding: '0 16px' }}>
            <IonButton
              expand="block"
              fill="outline"
              style={{ flex: 1 }}
              onClick={() => navigate(`/posts/${post.id}/edit`)}
            >
              Editar
            </IonButton>
            <IonButton
              expand="block"
              color="danger"
              fill="outline"
              style={{ flex: 1 }}
              onClick={() => setShowDeleteAlert(true)}
            >
              Eliminar
            </IonButton>
          </div>
        )}

        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => setShowDeleteAlert(false)}
          header="¿Eliminar publicación?"
          message="Esta acción no se puede deshacer."
          buttons={[
            {
              text: 'Cancelar',
              role: 'cancel',
            },
            {
              text: 'Eliminar',
              role: 'confirm',
              handler: () => {
                if (!post) return;
                void (async () => {
                  await deletePost(post.id);
                  navigate('/feed', {
                    replace: true,
                    state: { toastMessage: 'Publicación eliminada' },
                  });
                })();
              },
            },
          ]}
        />

        <IonToast
          isOpen={Boolean(infoToast)}
          message={infoToast ?? ''}
          duration={2000}
          onDidDismiss={() => setInfoToast(null)}
        />
      </IonContent>
    </IonPage>
  );
};
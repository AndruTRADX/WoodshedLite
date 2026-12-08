import {
  IonButton,
  IonButtons,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonList,
  IonPage,
  IonSpinner,
  IonText,
  IonTitle,
  IonToast,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import { add, moon, sunny } from 'ionicons/icons';
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { PostCard } from '../components/PostCard';
import { usePosts } from '../hooks/usePosts';
import { useTheme } from '../hooks/useTheme';

interface LocationState {
  toastMessage?: string;
}

export const FeedPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { posts, loading, reload, toggleLike } = usePosts();
  const { isDark, toggleTheme } = useTheme();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useIonViewWillEnter(() => {
    void reload();
    const state = location.state as LocationState | null;
    if (state?.toastMessage) {
      setToastMsg(state.toastMessage);
      window.history.replaceState({}, document.title);
    }
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              paddingLeft: '16px',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                backgroundColor: isDark ? '#f59e0b' : 'rgba(217, 119, 6, 0.16)',
                border: isDark ? 'none' : '1px solid rgba(217, 119, 6, 0.35)',
                color: isDark ? '#111317' : '#b45309',
                flexShrink: 0,
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </span>
            <IonTitle style={{ paddingLeft: 0 }}>Woodshed Lite</IonTitle>
          </div>

          <IonButtons slot="end">
            <IonButton
              fill="clear"
              aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
              onClick={() => void toggleTheme()}
            >
              <IonIcon slot="icon-only" icon={isDark ? sunny : moon} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '32px' }}>
            <IonSpinner color="primary" />
          </div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 24px' }}>
            <IonText color="medium">
              <p>Aún no hay registros de práctica. Toca + para agregar el primero.</p>
            </IonText>
          </div>
        ) : (
          <IonList lines="none" style={{ paddingTop: '6px', paddingBottom: '84px' }}>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onOpenDetail={(id) => navigate(`/posts/${id}`)}
                onToggleLike={toggleLike}
              />
            ))}
          </IonList>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton
            color="primary"
            aria-label="Crear publicación"
            onClick={() => navigate('/posts/new')}
          >
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonToast
          isOpen={Boolean(toastMsg)}
          message={toastMsg ?? ''}
          duration={2200}
          onDidDismiss={() => setToastMsg(null)}
        />
      </IonContent>
    </IonPage>
  );
};
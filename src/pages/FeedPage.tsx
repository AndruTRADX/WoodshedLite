import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonList,
  IonPage,
  IonSpinner,
  IonTitle,
  IonToast,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import { add } from 'ionicons/icons';
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { PostCard } from '../components/PostCard';
import { usePosts } from '../hooks/usePosts';

interface LocationState {
  toastMessage?: string;
}

export const FeedPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { posts, loading, reload, toggleLike } = usePosts();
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
          <IonTitle>Woodshed Lite</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '32px' }}>
            <IonSpinner />
          </div>
        ) : (
          <IonList>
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
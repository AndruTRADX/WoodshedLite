import {
  IonButton,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonText,
} from '@ionic/react';
import React, { useState } from 'react';

import { validatePostContent } from '../hooks/usePosts';
import { INSTRUMENTS } from '../models/Post';
import type { InstrumentType } from '../models/Post';


interface PostFormProps {
  initialContent?: string;
  initialInstrument?: InstrumentType | null;
  submitLabel: string;
  onSubmit: (content: string, instrument: InstrumentType | null) => Promise<void>;
}

const MAX_CHARS = 500;

export const PostForm: React.FC<PostFormProps> = ({
  initialContent = '',
  initialInstrument = null,
  submitLabel,
  onSubmit,
}) => {
  const [content, setContent] = useState<string>(initialContent);
  const [instrument, setInstrument] = useState<InstrumentType | null>(initialInstrument);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const validation = validatePostContent(content);
  const canSubmit = validation.valid && !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    try {
      await onSubmit(content, instrument);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <IonItem lines="full">
        <IonTextarea
          label="¿Qué practicaste hoy?"
          labelPlacement="stacked"
          rows={5}
          autoGrow
          placeholder="Cuéntale a la comunidad en qué estuviste trabajando..."
          value={content}
          onIonInput={(e) => setContent(e.detail.value ?? '')}
        />
      </IonItem>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '6px 16px',
        }}
      >
        <IonText color={!validation.valid && content.length > 0 ? 'danger' : 'medium'}>
          <small>{!validation.valid ? validation.error : 'Texto válido'}</small>
        </IonText>
        <IonText color={content.length > MAX_CHARS ? 'danger' : 'medium'}>
          <small>
            {content.length} / {MAX_CHARS}
          </small>
        </IonText>
      </div>

      <IonItem lines="full">
        <IonSelect
          label="Instrumento (opcional)"
          labelPlacement="stacked"
          placeholder="Selecciona un instrumento"
          value={instrument ?? undefined}
          onIonChange={(e) => setInstrument((e.detail.value as InstrumentType) ?? null)}
        >
          {INSTRUMENTS.map((inst) => (
            <IonSelectOption key={inst} value={inst}>
              {inst}
            </IonSelectOption>
          ))}
        </IonSelect>
      </IonItem>

      <div style={{ padding: '16px' }}>
        <IonButton expand="block" type="submit" disabled={!canSubmit}>
          {submitLabel}
        </IonButton>
      </div>
    </form>
  );
};
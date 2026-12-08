import { Haptics, ImpactStyle } from '@capacitor/haptics';
//(OE4, RNF-05, C-04)
function playTone(frequencies: number[], duration = 0.18): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);

      gain.gain.setValueAtTime(0.08, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + duration);
    });
  } catch {
    // Ignorar si el navegador bloquea autoplay de audio
  }
}

export async function triggerPublishFeedback(): Promise<void> {
  // Acorde ascendente suave tipo piano (C5 - E5 - G5)
  playTone([523.25, 659.25, 783.99], 0.25);
  try {
    await Haptics.impact({ style: ImpactStyle.Medium });
  } catch {
    // C-04: En navegador web Haptics no está disponible
  }
}

export async function triggerLikeFeedback(isLiked: boolean): Promise<void> {
  // Nota aguda al dar like, más grave al quitarlo
  playTone(isLiked ? [659.25, 880.0] : [440.0], 0.14);
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // C-04: En navegador web Haptics no está disponible
  }
}
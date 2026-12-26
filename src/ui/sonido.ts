let ctx: AudioContext | null = null;
export const sonido = { activo: true };

function nota(f: number, de: number, dura: number, tipo: OscillatorType = 'triangle', vol = 0.12, fFinal = f) {
  if (!sonido.activo) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const [o, g, t] = [ctx.createOscillator(), ctx.createGain(), ctx.currentTime + de];
    o.type = tipo;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(fFinal, t + dura);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dura + 0.02);
  } catch {
    /* Sin audio disponible. */
  }
}

export const toque = () => nota(520, 0, 0.07, 'sine', 0.07);
export const acierto = () => [523, 659, 784].forEach((f, i) => nota(f, i * 0.09, 0.22));
export const triunfo = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * 0.12, 0.3));
export const error = () => { nota(233, 0, 0.2); nota(175, 0.15, 0.34); };
export const golpe = () => nota(130, 0, 0.28, 'square', 0.16, 42);

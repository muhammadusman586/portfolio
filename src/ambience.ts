// All sounds are synthesized locally. No audio context exists until a click.
function createForest() {
  const ctx = new AudioContext();
  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  function rustle(frequency: number, level: number, duration = 0) {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = !duration;
    const filter = ctx.createBiquadFilter();
    filter.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(0, Math.random() * 2);
    if (duration) {
      gain.gain.exponentialRampToValueAtTime(.00001, ctx.currentTime + duration);
      source.stop(ctx.currentTime + duration);
    }
    return gain.gain;
  }
  const wind = rustle(640, 0);
  const rain = rustle(6200, 0);
  let nextBird = 0, nextSpark = 0, foot = -1;
  function update(progress: number, phase: number, pace: number, shower: number, nearFire: boolean) {
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime;
    wind.setTargetAtTime(.035 + .014 * Math.sin(now * .7), now, .15);
    rain.setTargetAtTime(shower * .046, now, .2);
    const step = Math.floor((phase + Math.PI / 2) / Math.PI);
    if (step !== foot && pace > .32) rustle(progress > 2.7 && progress < 5.5 ? 380 : 1200, .32 * pace, .18);
    foot = step;
    if (nearFire && now > nextSpark) {
      rustle(900 + Math.random() * 5000, .025 + Math.random() * .08, .045 + Math.random() * .12);
      nextSpark = now + Math.random() * .24;
    }
    if (progress < 2.6 && now > nextBird) {
      nextBird = now + 4 + Math.random() * 6;
      for (const delay of [0, .19, .47]) {
        const start = now + delay;
        const bird = ctx.createOscillator();
        const gain = ctx.createGain();
        bird.frequency.setValueAtTime(1950 + Math.random() * 320, start);
        bird.frequency.exponentialRampToValueAtTime(3250, start + .055);
        bird.frequency.exponentialRampToValueAtTime(2400, start + .15);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(.014, start + .025);
        gain.gain.exponentialRampToValueAtTime(.0001, start + .15);
        bird.connect(gain).connect(ctx.destination);
        bird.start(start);
        bird.stop(start + .16);
      }
    }
  }
  // A still scene provides no animation frames between scroll events.
  const timer = window.setInterval(() => {
    if (stillScene) update(...stillScene);
  }, 120);
  return { ctx, update, timer };
}

let forest: ReturnType<typeof createForest> | undefined;
export async function setSound(enabled: boolean) {
  if (enabled) forest ??= createForest();
  if (enabled) await forest?.ctx.resume();
  else await forest?.ctx.suspend();
}
type SceneAudio = Parameters<ReturnType<typeof createForest>['update']>;
let stillScene: SceneAudio | undefined;
export function soundscape(still: boolean, ...args: SceneAudio) {
  stillScene = still ? args : undefined;
  forest?.update(...args);
}
export function disposeSound() {
  clearInterval(forest?.timer);
  stillScene = undefined;
  void forest?.ctx.close();
  forest = undefined;
}

// Procedural Audio Synthesizer for Breath Pacing & Calming Ambience using Web Audio API

let audioCtx: AudioContext | null = null;
let ambientGainNode: GainNode | null = null;
let ambientOscillators: AudioNode[] = [];
let isAmbientPlaying = false;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a soothing gentle bell / singing bowl chime tone
 */
export function playChime(frequency: number = 432, duration: number = 2.5) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, now);

    // Subtle harmonic overtone
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(frequency * 2.02, now);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration);
    osc2.stop(now + duration);
  } catch (err) {
    console.warn('Audio playback not supported or user has not interacted yet', err);
  }
}

/**
 * Procedural soothing rainforest gentle ambient sound generator
 */
export function toggleRainforestAmbience(enable: boolean, volume: number = 0.15) {
  try {
    const ctx = getAudioContext();

    if (!enable) {
      if (ambientGainNode) {
        ambientGainNode.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 1);
        setTimeout(() => {
          ambientOscillators.forEach(node => {
            try { (node as AudioScheduledSourceNode).stop(); } catch {}
            node.disconnect();
          });
          ambientOscillators = [];
          isAmbientPlaying = false;
        }, 1100);
      }
      return false;
    }

    if (isAmbientPlaying) return true;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 2);
    masterGain.connect(ctx.destination);
    ambientGainNode = masterGain;

    // Generate soothing low warm drone (Earth/Rainforest resonant freq 136.1 Hz OM freq)
    const drone = ctx.createOscillator();
    drone.type = 'sine';
    drone.frequency.setValueAtTime(136.1, ctx.currentTime);

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.12, ctx.currentTime);
    drone.connect(droneGain);
    droneGain.connect(masterGain);
    drone.start();
    ambientOscillators.push(drone);

    // Warm second octave
    const drone2 = ctx.createOscillator();
    drone2.type = 'sine';
    drone2.frequency.setValueAtTime(272.2, ctx.currentTime);

    const droneGain2 = ctx.createGain();
    droneGain2.gain.setValueAtTime(0.06, ctx.currentTime);
    drone2.connect(droneGain2);
    droneGain2.connect(masterGain);
    drone2.start();
    ambientOscillators.push(drone2);

    isAmbientPlaying = true;
    return true;
  } catch (err) {
    console.warn('Ambience audio error', err);
    return false;
  }
}

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface ChristmasLofiPlayerProps {
  theme?: ThemeMode;
  lang?: Language;
}

interface MelodyNote {
  /** MIDI note number, or null for rest */
  midi: number | null;
  /** Start time in beats within the track */
  beat: number;
  /** Duration in beats */
  dur: number;
  /** Soft expression multiplier (0..1) */
  vel?: number;
}

interface ChordEvent {
  beat: number;
  dur: number;
  /** Chord tones as MIDI note numbers */
  notes: number[];
  /** Bass root note */
  bass: number;
}

interface LofiTrack {
  id: string;
  titleEn: string;
  titleJa: string;
  titleFi: string;
  bpm: number;
  beatsPerBar: number;
  totalBeats: number;
  swing?: number;
  melody: MelodyNote[];
  chords: ChordEvent[];
}

const midiToFreq = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

const TRACKS: LofiTrack[] = [
  {
    id: 'jingle-bells',
    titleEn: 'Jingle Bells · Lofi Sax',
    titleJa: 'ジングルベル · ローファイ',
    titleFi: 'Kulkuset · Lofi Sax',
    bpm: 94,
    beatsPerBar: 4,
    totalBeats: 64,
    swing: 0.14,
    chords: [
      { beat: 0, dur: 4, notes: [57, 60, 64, 65], bass: 41 }, // Fmaj7
      { beat: 4, dur: 4, notes: [57, 60, 64, 65], bass: 41 }, // Fmaj7
      { beat: 8, dur: 4, notes: [58, 62, 65, 69], bass: 46 }, // Bbmaj7
      { beat: 12, dur: 4, notes: [57, 60, 64, 67], bass: 41 }, // Fmaj9
      { beat: 16, dur: 4, notes: [58, 62, 65, 69], bass: 46 }, // Bbmaj7
      { beat: 20, dur: 4, notes: [57, 60, 64, 65], bass: 45 }, // Fmaj7/A
      { beat: 24, dur: 2, notes: [55, 58, 62, 65], bass: 43 }, // Gm7
      { beat: 26, dur: 2, notes: [55, 58, 62, 64], bass: 48 }, // C9
      { beat: 28, dur: 2, notes: [58, 60, 62, 65], bass: 48 }, // C7sus4
      { beat: 30, dur: 2, notes: [58, 60, 62, 64], bass: 48 }, // C9
      { beat: 32, dur: 4, notes: [57, 60, 64, 65], bass: 41 }, // Fmaj7
      { beat: 36, dur: 4, notes: [57, 60, 64, 67], bass: 41 }, // Fmaj9
      { beat: 40, dur: 4, notes: [58, 62, 65, 69], bass: 46 }, // Bbmaj7
      { beat: 44, dur: 4, notes: [57, 60, 64, 65], bass: 45 }, // Fmaj7/A
      { beat: 48, dur: 4, notes: [58, 62, 65, 69], bass: 46 }, // Bbmaj7
      { beat: 52, dur: 4, notes: [57, 60, 62, 65], bass: 45 }, // Dm7/A
      { beat: 56, dur: 4, notes: [58, 62, 64, 67], bass: 48 }, // C9
      { beat: 60, dur: 4, notes: [57, 60, 64, 67], bass: 41 }, // Fmaj9
    ],
    melody: [
      // Bar 1
      { midi: 69, beat: 0, dur: 0.9, vel: 0.85 },
      { midi: 69, beat: 1, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 2, dur: 1.85, vel: 0.92 },
      // Bar 2
      { midi: 69, beat: 4, dur: 0.9, vel: 0.84 },
      { midi: 69, beat: 5, dur: 0.9, vel: 0.84 },
      { midi: 69, beat: 6, dur: 1.85, vel: 0.92 },
      // Bar 3
      { midi: 69, beat: 8, dur: 0.9, vel: 0.86 },
      { midi: 72, beat: 9, dur: 0.9, vel: 0.94 },
      { midi: 65, beat: 10, dur: 1.4, vel: 0.82 },
      { midi: 67, beat: 11.5, dur: 0.45, vel: 0.78 },
      // Bar 4
      { midi: 69, beat: 12, dur: 3.3, vel: 0.95 },
      // Bar 5
      { midi: 70, beat: 16, dur: 0.9, vel: 0.85 },
      { midi: 70, beat: 17, dur: 0.9, vel: 0.85 },
      { midi: 70, beat: 18, dur: 1.35, vel: 0.88 },
      { midi: 70, beat: 19.5, dur: 0.45, vel: 0.75 },
      // Bar 6
      { midi: 70, beat: 20, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 21, dur: 0.9, vel: 0.84 },
      { midi: 69, beat: 22, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 23, dur: 0.45, vel: 0.74 },
      { midi: 69, beat: 23.5, dur: 0.45, vel: 0.78 },
      // Bar 7
      { midi: 69, beat: 24, dur: 0.9, vel: 0.86 },
      { midi: 67, beat: 25, dur: 0.9, vel: 0.82 },
      { midi: 67, beat: 26, dur: 0.9, vel: 0.8 },
      { midi: 69, beat: 27, dur: 0.9, vel: 0.86 },
      // Bar 8
      { midi: 67, beat: 28, dur: 1.85, vel: 0.82 },
      { midi: 72, beat: 30, dur: 1.75, vel: 0.9 },
      // Bar 9
      { midi: 69, beat: 32, dur: 0.9, vel: 0.86 },
      { midi: 69, beat: 33, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 34, dur: 1.85, vel: 0.92 },
      // Bar 10
      { midi: 69, beat: 36, dur: 0.9, vel: 0.84 },
      { midi: 69, beat: 37, dur: 0.9, vel: 0.84 },
      { midi: 69, beat: 38, dur: 1.85, vel: 0.92 },
      // Bar 11
      { midi: 69, beat: 40, dur: 0.9, vel: 0.86 },
      { midi: 72, beat: 41, dur: 0.9, vel: 0.94 },
      { midi: 65, beat: 42, dur: 1.4, vel: 0.82 },
      { midi: 67, beat: 43.5, dur: 0.45, vel: 0.78 },
      // Bar 12
      { midi: 69, beat: 44, dur: 3.3, vel: 0.95 },
      // Bar 13
      { midi: 70, beat: 48, dur: 0.9, vel: 0.85 },
      { midi: 70, beat: 49, dur: 0.9, vel: 0.85 },
      { midi: 70, beat: 50, dur: 1.35, vel: 0.88 },
      { midi: 70, beat: 51.5, dur: 0.45, vel: 0.75 },
      // Bar 14
      { midi: 70, beat: 52, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 53, dur: 0.9, vel: 0.84 },
      { midi: 69, beat: 54, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 55, dur: 0.45, vel: 0.74 },
      { midi: 69, beat: 55.5, dur: 0.45, vel: 0.78 },
      // Bar 15
      { midi: 72, beat: 56, dur: 0.9, vel: 0.92 },
      { midi: 72, beat: 57, dur: 0.9, vel: 0.9 },
      { midi: 70, beat: 58, dur: 0.9, vel: 0.86 },
      { midi: 67, beat: 59, dur: 0.9, vel: 0.8 },
      // Bar 16
      { midi: 65, beat: 60, dur: 3.5, vel: 0.9 },
    ],
  },
  {
    id: 'silent-night',
    titleEn: 'Silent Night · Midnight Jazz',
    titleJa: 'きよしこの夜 · サックス',
    titleFi: 'Jouluyö, juhlayö · Lofi',
    bpm: 82,
    beatsPerBar: 3,
    totalBeats: 72,
    chords: [
      { beat: 0, dur: 6, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
      { beat: 6, dur: 6, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
      { beat: 12, dur: 3, notes: [53, 57, 60, 64], bass: 43 }, // Fmaj7/G
      { beat: 15, dur: 3, notes: [53, 59, 62, 64], bass: 43 }, // G13
      { beat: 18, dur: 6, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
      { beat: 24, dur: 6, notes: [57, 60, 64, 67], bass: 41 }, // Fmaj9
      { beat: 30, dur: 6, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
      { beat: 36, dur: 6, notes: [57, 60, 64, 67], bass: 41 }, // Fmaj9
      { beat: 42, dur: 3, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
      { beat: 45, dur: 3, notes: [55, 60, 64, 67], bass: 45 }, // Am7
      { beat: 48, dur: 3, notes: [57, 60, 64, 65], bass: 43 }, // G13sus
      { beat: 51, dur: 3, notes: [53, 59, 62, 65], bass: 43 }, // G7
      { beat: 54, dur: 3, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
      { beat: 57, dur: 3, notes: [55, 60, 64, 67], bass: 45 }, // Am7
      { beat: 60, dur: 3, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
      { beat: 63, dur: 3, notes: [53, 59, 62, 64], bass: 43 }, // G13
      { beat: 66, dur: 6, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj9
    ],
    melody: [
      { midi: 67, beat: 0, dur: 1.45, vel: 0.85 },
      { midi: 69, beat: 1.5, dur: 0.45, vel: 0.82 },
      { midi: 67, beat: 2, dur: 0.95, vel: 0.8 },
      { midi: 64, beat: 3, dur: 2.8, vel: 0.84 },
      { midi: 67, beat: 6, dur: 1.45, vel: 0.85 },
      { midi: 69, beat: 7.5, dur: 0.45, vel: 0.82 },
      { midi: 67, beat: 8, dur: 0.95, vel: 0.8 },
      { midi: 64, beat: 9, dur: 2.8, vel: 0.84 },
      { midi: 74, beat: 12, dur: 1.9, vel: 0.92 },
      { midi: 74, beat: 14, dur: 0.95, vel: 0.86 },
      { midi: 71, beat: 15, dur: 2.8, vel: 0.88 },
      { midi: 72, beat: 18, dur: 1.9, vel: 0.92 },
      { midi: 72, beat: 20, dur: 0.95, vel: 0.84 },
      { midi: 67, beat: 21, dur: 2.8, vel: 0.82 },
      { midi: 69, beat: 24, dur: 1.9, vel: 0.88 },
      { midi: 69, beat: 26, dur: 0.95, vel: 0.85 },
      { midi: 72, beat: 27, dur: 1.45, vel: 0.9 },
      { midi: 71, beat: 28.5, dur: 0.45, vel: 0.82 },
      { midi: 69, beat: 29, dur: 0.95, vel: 0.82 },
      { midi: 67, beat: 30, dur: 1.45, vel: 0.84 },
      { midi: 69, beat: 31.5, dur: 0.45, vel: 0.82 },
      { midi: 67, beat: 32, dur: 0.95, vel: 0.78 },
      { midi: 64, beat: 33, dur: 2.8, vel: 0.84 },
      { midi: 69, beat: 36, dur: 1.9, vel: 0.88 },
      { midi: 69, beat: 38, dur: 0.95, vel: 0.85 },
      { midi: 72, beat: 39, dur: 1.45, vel: 0.9 },
      { midi: 71, beat: 40.5, dur: 0.45, vel: 0.82 },
      { midi: 69, beat: 41, dur: 0.95, vel: 0.82 },
      { midi: 67, beat: 42, dur: 1.45, vel: 0.84 },
      { midi: 69, beat: 43.5, dur: 0.45, vel: 0.82 },
      { midi: 67, beat: 44, dur: 0.95, vel: 0.78 },
      { midi: 64, beat: 45, dur: 2.8, vel: 0.84 },
      { midi: 74, beat: 48, dur: 1.9, vel: 0.92 },
      { midi: 74, beat: 50, dur: 0.95, vel: 0.88 },
      { midi: 77, beat: 51, dur: 1.45, vel: 0.95 },
      { midi: 74, beat: 52.5, dur: 0.45, vel: 0.84 },
      { midi: 71, beat: 53, dur: 0.95, vel: 0.86 },
      { midi: 72, beat: 54, dur: 2.8, vel: 0.92 },
      { midi: 76, beat: 57, dur: 2.6, vel: 0.95 },
      { midi: 72, beat: 60, dur: 1.45, vel: 0.86 },
      { midi: 67, beat: 61.5, dur: 0.45, vel: 0.78 },
      { midi: 64, beat: 62, dur: 0.95, vel: 0.8 },
      { midi: 67, beat: 63, dur: 1.45, vel: 0.82 },
      { midi: 65, beat: 64.5, dur: 0.45, vel: 0.76 },
      { midi: 62, beat: 65, dur: 0.95, vel: 0.76 },
      { midi: 60, beat: 66, dur: 4.2, vel: 0.86 },
    ],
  },
  {
    id: 'merry-christmas',
    titleEn: 'Merry Christmas · Warm Sax',
    titleJa: 'メリークリスマス · サックス',
    titleFi: 'Hyvää joulua · Lofi Sax',
    bpm: 100,
    beatsPerBar: 3,
    totalBeats: 48,
    chords: [
      { beat: 0, dur: 3, notes: [59, 62, 66, 67], bass: 43 }, // Gmaj7
      { beat: 3, dur: 3, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj7
      { beat: 6, dur: 3, notes: [57, 60, 64, 67], bass: 45 }, // Am7
      { beat: 9, dur: 3, notes: [57, 60, 64, 66], bass: 50 }, // D9
      { beat: 12, dur: 3, notes: [55, 59, 62, 66], bass: 40 }, // Em9
      { beat: 15, dur: 3, notes: [57, 60, 64, 67], bass: 45 }, // Am7
      { beat: 18, dur: 1.5, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj7
      { beat: 19.5, dur: 1.5, notes: [57, 60, 64, 66], bass: 50 }, // D9
      { beat: 21, dur: 3, notes: [59, 62, 66, 67], bass: 43 }, // Gmaj7
      { beat: 24, dur: 3, notes: [59, 62, 66, 67], bass: 43 }, // Gmaj7
      { beat: 27, dur: 3, notes: [55, 59, 62, 66], bass: 40 }, // Em9
      { beat: 30, dur: 3, notes: [57, 60, 64, 67], bass: 45 }, // Am7
      { beat: 33, dur: 3, notes: [57, 60, 64, 66], bass: 50 }, // D9
      { beat: 36, dur: 3, notes: [55, 59, 62, 66], bass: 40 }, // Em9
      { beat: 39, dur: 3, notes: [59, 62, 66, 69], bass: 47 }, // Bm7
      { beat: 42, dur: 1.5, notes: [55, 59, 62, 64], bass: 48 }, // Cmaj7
      { beat: 43.5, dur: 1.5, notes: [57, 60, 64, 66], bass: 50 }, // D9
      { beat: 45, dur: 3, notes: [59, 62, 66, 67], bass: 43 }, // Gmaj7
    ],
    melody: [
      { midi: 62, beat: 0, dur: 0.9, vel: 0.8 },
      { midi: 67, beat: 1, dur: 0.9, vel: 0.88 },
      { midi: 67, beat: 2, dur: 0.45, vel: 0.82 },
      { midi: 69, beat: 2.5, dur: 0.45, vel: 0.82 },
      { midi: 67, beat: 3, dur: 0.45, vel: 0.82 },
      { midi: 66, beat: 3.5, dur: 0.45, vel: 0.78 },
      { midi: 64, beat: 4, dur: 0.9, vel: 0.82 },
      { midi: 64, beat: 5, dur: 0.9, vel: 0.82 },
      { midi: 64, beat: 6, dur: 0.9, vel: 0.84 },
      { midi: 69, beat: 7, dur: 0.9, vel: 0.9 },
      { midi: 69, beat: 8, dur: 0.45, vel: 0.84 },
      { midi: 71, beat: 8.5, dur: 0.45, vel: 0.86 },
      { midi: 69, beat: 9, dur: 0.45, vel: 0.84 },
      { midi: 67, beat: 9.5, dur: 0.45, vel: 0.8 },
      { midi: 66, beat: 10, dur: 0.9, vel: 0.82 },
      { midi: 62, beat: 11, dur: 0.9, vel: 0.78 },
      { midi: 62, beat: 12, dur: 0.9, vel: 0.8 },
      { midi: 71, beat: 13, dur: 0.9, vel: 0.92 },
      { midi: 71, beat: 14, dur: 0.45, vel: 0.86 },
      { midi: 72, beat: 14.5, dur: 0.45, vel: 0.88 },
      { midi: 71, beat: 15, dur: 0.45, vel: 0.84 },
      { midi: 69, beat: 15.5, dur: 0.45, vel: 0.8 },
      { midi: 67, beat: 16, dur: 0.9, vel: 0.84 },
      { midi: 64, beat: 17, dur: 0.9, vel: 0.78 },
      { midi: 62, beat: 18, dur: 0.45, vel: 0.76 },
      { midi: 62, beat: 18.5, dur: 0.45, vel: 0.78 },
      { midi: 64, beat: 19, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 20, dur: 0.9, vel: 0.88 },
      { midi: 66, beat: 21, dur: 0.9, vel: 0.84 },
      { midi: 67, beat: 22, dur: 1.85, vel: 0.92 },
      { midi: 62, beat: 24, dur: 0.9, vel: 0.8 },
      { midi: 67, beat: 25, dur: 0.9, vel: 0.88 },
      { midi: 67, beat: 26, dur: 0.9, vel: 0.86 },
      { midi: 67, beat: 27, dur: 0.9, vel: 0.84 },
      { midi: 66, beat: 28, dur: 1.85, vel: 0.82 },
      { midi: 66, beat: 30, dur: 0.9, vel: 0.82 },
      { midi: 67, beat: 31, dur: 0.9, vel: 0.84 },
      { midi: 66, beat: 32, dur: 0.9, vel: 0.82 },
      { midi: 64, beat: 33, dur: 0.9, vel: 0.8 },
      { midi: 62, beat: 34, dur: 1.85, vel: 0.8 },
      { midi: 69, beat: 36, dur: 0.9, vel: 0.86 },
      { midi: 71, beat: 37, dur: 0.9, vel: 0.9 },
      { midi: 69, beat: 38, dur: 0.45, vel: 0.84 },
      { midi: 67, beat: 38.5, dur: 0.45, vel: 0.8 },
      { midi: 74, beat: 39, dur: 0.9, vel: 0.94 },
      { midi: 62, beat: 40, dur: 0.9, vel: 0.78 },
      { midi: 62, beat: 41, dur: 0.45, vel: 0.76 },
      { midi: 62, beat: 41.5, dur: 0.45, vel: 0.78 },
      { midi: 64, beat: 42, dur: 0.9, vel: 0.82 },
      { midi: 69, beat: 43, dur: 0.9, vel: 0.88 },
      { midi: 66, beat: 44, dur: 0.9, vel: 0.84 },
      { midi: 67, beat: 45, dur: 2.5, vel: 0.92 },
    ],
  },
];

function createReverbImpulse(ctx: AudioContext, duration = 2.4, decay = 2.7): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch += 1) {
    const channel = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      channel[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
  }
  return impulse;
}

function createNoiseBuffer(ctx: AudioContext, duration = 3, withVinylPops = false): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    // Soft pink-ish tilt for cozy vinyl warmth
    last = (last + 0.04 * white) / 1.04;
    let sample = last * 2.2;
    if (withVinylPops && Math.random() < 0.00018) {
      sample += (Math.random() * 2 - 1) * 0.55;
    }
    data[i] = sample;
  }
  return buffer;
}

function createSoftTapeCurve(amount = 6): Float32Array<ArrayBuffer> {
  const samples = 256;
  const buffer = new ArrayBuffer(samples * 4);
  const curve = new Float32Array(buffer);
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * (1 + amount * 0.14)) / Math.tanh(1 + amount * 0.14);
  }
  return curve;
}

export default function ChristmasLofiPlayer({
  theme = 'light',
  lang = 'en',
}: ChristmasLofiPlayerProps) {
  const isDark = theme === 'dark';
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.42);
  const [trackIdx, setTrackIdx] = useState(0);
  const [showVolume, setShowVolume] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const dryBusRef = useRef<GainNode | null>(null);
  const reverbSendRef = useRef<GainNode | null>(null);
  const vinylGainRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const schedulerTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const userPausedRef = useRef(false);
  const trackIdxRef = useRef(0);
  const nextStepTimeRef = useRef(0);
  const stepBeatRef = useRef(0);
  const volumeRef = useRef(0.42);
  const mutedRef = useRef(false);

  useEffect(() => {
    trackIdxRef.current = trackIdx;
  }, [trackIdx]);

  useEffect(() => {
    volumeRef.current = volume;
    mutedRef.current = isMuted;
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const target = isMuted ? 0 : volume * 0.72;
      master.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
    }
  }, [volume, isMuted]);

  const ensureAudioGraph = useCallback(() => {
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      return audioCtxRef.current;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    // Gentle lofi master bus: soft tape warmth -> warm lowpass -> master gain
    const masterGain = ctx.createGain();
    masterGain.gain.value = mutedRef.current ? 0 : volumeRef.current * 0.72;
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    const masterLP = ctx.createBiquadFilter();
    masterLP.type = 'lowpass';
    masterLP.frequency.value = 2850;
    masterLP.Q.value = 0.55;
    masterLP.connect(masterGain);

    const tapeShaper = ctx.createWaveShaper();
    tapeShaper.curve = createSoftTapeCurve(4);
    tapeShaper.oversample = '2x';
    tapeShaper.connect(masterLP);

    const dryBus = ctx.createGain();
    dryBus.gain.value = 0.85;
    dryBus.connect(tapeShaper);
    dryBusRef.current = dryBus;

    const convolver = ctx.createConvolver();
    convolver.buffer = createReverbImpulse(ctx, 2.5, 2.8);
    const reverbWet = ctx.createGain();
    reverbWet.gain.value = 0.34;
    convolver.connect(reverbWet);
    reverbWet.connect(masterLP);

    const reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.65;
    reverbSend.connect(convolver);
    reverbSendRef.current = reverbSend;

    // Soft looping vinyl hiss & snow-night crackle
    noiseBufferRef.current = createNoiseBuffer(ctx, 2.5, false);
    const vinylBuf = createNoiseBuffer(ctx, 4.0, true);
    const vinylSrc = ctx.createBufferSource();
    vinylSrc.buffer = vinylBuf;
    vinylSrc.loop = true;

    const vinylHP = ctx.createBiquadFilter();
    vinylHP.type = 'highpass';
    vinylHP.frequency.value = 700;

    const vinylLP = ctx.createBiquadFilter();
    vinylLP.type = 'lowpass';
    vinylLP.frequency.value = 3200;

    const vinylGain = ctx.createGain();
    vinylGain.gain.value = 0.0;
    vinylSrc.connect(vinylHP);
    vinylHP.connect(vinylLP);
    vinylLP.connect(vinylGain);
    vinylGain.connect(masterGain);
    vinylSrc.start();
    vinylGainRef.current = vinylGain;

    return ctx;
  }, []);

  /** Expressive warm lofi saxophone voice */
  const playSaxNote = useCallback((ctx: AudioContext, freq: number, time: number, dur: number, vel = 0.85) => {
    const dry = dryBusRef.current;
    const rev = reverbSendRef.current;
    if (!dry || !rev) return;

    const end = time + Math.max(0.16, dur);
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq, time);
    // Subtle natural pitch bloom / micro-detune for warm analog reed character
    osc1.detune.setValueAtTime(-12, time);
    osc1.detune.linearRampToValueAtTime(2, time + Math.min(0.09, dur * 0.35));
    osc2.detune.setValueAtTime(4, time);

    // Delayed gentle jazz vibrato
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 5.1;
    lfoGain.gain.setValueAtTime(0, time);
    lfoGain.gain.linearRampToValueAtTime(0.0, time + 0.14);
    lfoGain.gain.linearRampToValueAtTime(dur > 0.7 ? 11 : 4.5, time + Math.min(0.45, dur * 0.8));
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.detune);
    lfoGain.connect(osc2.detune);

    // Warm vocal/reed formant shaping
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 1.65;
    filter.frequency.setValueAtTime(Math.max(420, freq * 1.3), time);
    filter.frequency.linearRampToValueAtTime(Math.min(1850, freq * 3.1), time + 0.11);
    filter.frequency.exponentialRampToValueAtTime(Math.max(520, freq * 1.75), end);

    const formant = ctx.createBiquadFilter();
    formant.type = 'peaking';
    formant.frequency.value = 920;
    formant.Q.value = 1.8;
    formant.gain.value = 4.5;

    const mix2 = ctx.createGain();
    mix2.gain.value = 0.55;

    const env = ctx.createGain();
    const peak = 0.14 * vel;
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.085);
    env.gain.linearRampToValueAtTime(peak * 0.82, time + Math.min(0.24, dur * 0.6));
    env.gain.exponentialRampToValueAtTime(0.0001, end + 0.12);

    osc1.connect(filter);
    osc2.connect(mix2);
    mix2.connect(filter);
    filter.connect(formant);
    formant.connect(env);
    env.connect(dry);
    env.connect(rev);

    // Tiny breathy air puff at note onset
    if (noiseBufferRef.current) {
      const breath = ctx.createBufferSource();
      breath.buffer = noiseBufferRef.current;
      const bFilter = ctx.createBiquadFilter();
      bFilter.type = 'bandpass';
      bFilter.frequency.value = 1650;
      bFilter.Q.value = 1.1;
      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(0.0001, time);
      bGain.gain.linearRampToValueAtTime(0.022 * vel, time + 0.03);
      bGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
      breath.connect(bFilter);
      bFilter.connect(bGain);
      bGain.connect(dry);
      breath.start(time);
      breath.stop(time + 0.18);
    }

    osc1.start(time);
    osc2.start(time);
    lfo.start(time);
    osc1.stop(end + 0.16);
    osc2.stop(end + 0.16);
    lfo.stop(end + 0.16);
  }, []);

  /** Warm Rhodes electric piano chord pad */
  const playRhodesChord = useCallback((ctx: AudioContext, notes: number[], time: number, dur: number) => {
    const dry = dryBusRef.current;
    const rev = reverbSendRef.current;
    if (!dry || !rev) return;

    const end = time + dur + 0.25;
    notes.forEach((midi, idx) => {
      const f = midiToFreq(midi);
      const t = time + idx * 0.018; // subtle rolled chord feel
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);

      const tine = ctx.createOscillator();
      tine.type = 'triangle';
      tine.frequency.setValueAtTime(f * 2, t);
      const tineGain = ctx.createGain();
      tineGain.gain.setValueAtTime(0.0001, t);
      tineGain.gain.linearRampToValueAtTime(0.012, t + 0.015);
      tineGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.042, t + 0.035);
      g.gain.exponentialRampToValueAtTime(0.016, t + dur * 0.72);
      g.gain.exponentialRampToValueAtTime(0.0001, end);

      osc.connect(g);
      tine.connect(tineGain);
      tineGain.connect(g);
      g.connect(dry);
      g.connect(rev);

      osc.start(t);
      tine.start(t);
      osc.stop(end + 0.05);
      tine.stop(t + 0.55);
    });
  }, []);

  /** Soft mellow bass note */
  const playBassNote = useCallback((ctx: AudioContext, midi: number, time: number, dur: number) => {
    const dry = dryBusRef.current;
    if (!dry) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.14, time + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(g);
    g.connect(dry);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }, []);

  /** Delicate sleigh bell jingle shimmer */
  const playJingleBell = useCallback((ctx: AudioContext, time: number, accent = 1) => {
    const dry = dryBusRef.current;
    const rev = reverbSendRef.current;
    if (!dry || !rev || !noiseBufferRef.current) return;

    // Gentle filtered metallic shaker burst
    const src = ctx.createBufferSource();
    src.buffer = noiseBufferRef.current;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 5400 + Math.random() * 1400;
    bp.Q.value = 3.2;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.022 * accent, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);

    src.connect(bp);
    bp.connect(g);
    g.connect(dry);
    g.connect(rev);
    src.start(time);
    src.stop(time + 0.18);

    // Subtle bell partials for authentic quiet Christmas jingle sparkle
    [3520, 4698].forEach((hz, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(hz + (Math.random() - 0.5) * 40, time);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, time);
      og.gain.linearRampToValueAtTime((i === 0 ? 0.008 : 0.005) * accent, time + 0.004);
      og.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
      o.connect(og);
      og.connect(rev);
      o.start(time);
      o.stop(time + 0.25);
    });
  }, []);

  /** Soft brushed lofi kick & snare */
  const playBrushKick = useCallback((ctx: AudioContext, time: number) => {
    const dry = dryBusRef.current;
    if (!dry) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(108, time);
    osc.frequency.exponentialRampToValueAtTime(44, time + 0.12);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.11, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);

    osc.connect(g);
    g.connect(dry);
    osc.start(time);
    osc.stop(time + 0.24);
  }, []);

  const playBrushSnare = useCallback((ctx: AudioContext, time: number) => {
    const dry = dryBusRef.current;
    if (!dry || !noiseBufferRef.current) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBufferRef.current;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1850;
    f.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.025, time + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    src.connect(f);
    f.connect(g);
    g.connect(dry);
    src.start(time);
    src.stop(time + 0.18);
  }, []);

  const scheduleHalfBeat = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || !isPlayingRef.current) return;

    const track = TRACKS[trackIdxRef.current];
    const secPerBeat = 60 / track.bpm;
    const beat = stepBeatRef.current;
    const isOffHalf = Math.abs((beat % 1) - 0.5) < 0.01;
    const swingDelay = isOffHalf && track.swing ? track.swing * secPerBeat : 0;
    const t = nextStepTimeRef.current + swingDelay;

    // Melody notes on this half-beat
    for (const note of track.melody) {
      if (note.midi !== null && Math.abs(note.beat - beat) < 0.01) {
        playSaxNote(ctx, midiToFreq(note.midi), t, note.dur * secPerBeat, note.vel ?? 0.85);
      }
    }

    // Chords & bass
    for (const chord of track.chords) {
      if (Math.abs(chord.beat - beat) < 0.01) {
        playRhodesChord(ctx, chord.notes, t, chord.dur * secPerBeat);
        playBassNote(ctx, chord.bass, t, Math.min(chord.dur, 2.8) * secPerBeat);
      }
    }

    // Subtle lofi beat & sleigh bell jingles
    const beatInBar = beat % track.beatsPerBar;
    if (Math.abs(beatInBar) < 0.01) {
      playBrushKick(ctx, t);
      playJingleBell(ctx, t, 0.9);
    } else if (track.beatsPerBar === 4 && Math.abs(beatInBar - 2) < 0.01) {
      playBrushSnare(ctx, t);
      playJingleBell(ctx, t, 0.72);
    } else if (track.beatsPerBar === 4 && (Math.abs(beatInBar - 1) < 0.01 || Math.abs(beatInBar - 3) < 0.01)) {
      playJingleBell(ctx, t, 0.5);
    } else if (track.beatsPerBar === 3 && Math.abs(beatInBar - 1) < 0.01) {
      playJingleBell(ctx, t, 0.45);
    } else if (track.beatsPerBar === 3 && Math.abs(beatInBar - 2) < 0.01) {
      playBrushSnare(ctx, t);
      playJingleBell(ctx, t, 0.58);
    } else if (Math.abs(beatInBar - 1.5) < 0.01) {
      playBrushKick(ctx, t);
    }

    // Advance by half a beat
    nextStepTimeRef.current += secPerBeat * 0.5;
    stepBeatRef.current = beat + 0.5;

    // Loop smoothly to next Christmas track when finished
    if (stepBeatRef.current >= track.totalBeats) {
      stepBeatRef.current = 0;
      const nextIdx = (trackIdxRef.current + 1) % TRACKS.length;
      trackIdxRef.current = nextIdx;
      setTrackIdx(nextIdx);
    }
  }, [playBassNote, playBrushKick, playBrushSnare, playJingleBell, playRhodesChord, playSaxNote]);

  const stopScheduler = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      window.clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
  }, []);

  const startPlayback = useCallback(async () => {
    const ctx = ensureAudioGraph();
    if (!ctx) return false;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    } catch {
      return false;
    }
    if (ctx.state !== 'running') return false;

    if (!isPlayingRef.current) {
      isPlayingRef.current = true;
      setIsPlaying(true);
      nextStepTimeRef.current = ctx.currentTime + 0.08;
      if (vinylGainRef.current) {
        vinylGainRef.current.gain.setTargetAtTime(0.016, ctx.currentTime, 0.35);
      }
      stopScheduler();
      schedulerTimerRef.current = window.setInterval(() => {
        const audio = audioCtxRef.current;
        if (!audio || !isPlayingRef.current) return;
        while (nextStepTimeRef.current < audio.currentTime + 0.22) {
          scheduleHalfBeat();
        }
      }, 60);
    }
    return true;
  }, [ensureAudioGraph, scheduleHalfBeat, stopScheduler]);

  const pausePlayback = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    stopScheduler();
    const ctx = audioCtxRef.current;
    if (ctx && vinylGainRef.current) {
      vinylGainRef.current.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
    }
  }, [stopScheduler]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      userPausedRef.current = true;
      pausePlayback();
    } else {
      userPausedRef.current = false;
      await startPlayback();
    }
  };

  const handleNextTrack = async () => {
    const nextIdx = (trackIdxRef.current + 1) % TRACKS.length;
    trackIdxRef.current = nextIdx;
    setTrackIdx(nextIdx);
    stepBeatRef.current = 0;
    const ctx = audioCtxRef.current;
    if (ctx && isPlayingRef.current) {
      nextStepTimeRef.current = ctx.currentTime + 0.08;
    } else {
      userPausedRef.current = false;
      await startPlayback();
    }
  };

  // Gently attempt autoplay on mount and seamlessly arm on first user gesture
  useEffect(() => {
    let cancelled = false;
    void startPlayback();

    const unlockOnGesture = () => {
      if (cancelled || userPausedRef.current || isPlayingRef.current) return;
      void startPlayback().then((ok) => {
        if (ok) {
          cleanup();
        }
      });
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', unlockOnGesture, true);
      window.removeEventListener('keydown', unlockOnGesture, true);
    };

    window.addEventListener('pointerdown', unlockOnGesture, true);
    window.addEventListener('keydown', unlockOnGesture, true);

    return () => {
      cancelled = true;
      cleanup();
      stopScheduler();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [startPlayback, stopScheduler]);

  const track = TRACKS[trackIdx];
  const label = lang === 'ja' ? track.titleJa : lang === 'fi' ? track.titleFi : track.titleEn;

  return (
    <div
      className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40 select-none"
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      <div
        className={`flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 rounded-full border backdrop-blur-md transition-all duration-300 ${
          isDark
            ? 'bg-[#0B1B2E]/88 border-sky-200/20 text-slate-100 shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
            : 'bg-[#F5F9FE]/90 border-sky-200/90 text-slate-800 shadow-[0_6px_18px_rgba(15,31,51,0.12)]'
        }`}
      >
        {/* Play / Pause Button */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause Christmas lofi music' : 'Play Christmas lofi music'}
          title={isPlaying ? 'Pause' : 'Play Lofi Christmas Sax'}
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isDark
              ? 'bg-emerald-800/45 hover:bg-emerald-700/60 text-emerald-100 border border-emerald-400/25'
              : 'bg-emerald-700/12 hover:bg-emerald-700/20 text-emerald-900 border border-emerald-700/20'
          }`}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>

        {/* Soft animated equalizer bars + label */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <span
                key={bar}
                className={`w-[2.5px] h-full rounded-full ${
                  isDark ? 'bg-sky-200/80' : 'bg-emerald-800/70'
                } ${isPlaying && !isMuted ? 'animate-eq-bar' : 'scale-y-30 opacity-50'}`}
                style={{
                  animationDelay: `${bar * 0.22}s`,
                  animationDuration: `${0.9 + bar * 0.18}s`,
                }}
              />
            ))}
          </div>
          <span className="text-[11px] font-mono tracking-tight truncate max-w-[132px] sm:max-w-[168px]">
            🎷 {label}
          </span>
        </div>

        {/* Next track */}
        <button
          type="button"
          onClick={handleNextTrack}
          aria-label="Next Christmas jingle"
          title="Next track"
          className={`p-1 rounded-full transition-colors cursor-pointer shrink-0 ${
            isDark ? 'hover:bg-sky-900/60 text-slate-300' : 'hover:bg-sky-100 text-slate-600'
          }`}
        >
          <SkipForward className="w-3.5 h-3.5" />
        </button>

        {/* Mute / Volume */}
        <button
          type="button"
          onClick={() => setIsMuted((m) => !m)}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          title={isMuted ? 'Unmute' : 'Mute'}
          className={`p-1 rounded-full transition-colors cursor-pointer shrink-0 ${
            isDark ? 'hover:bg-sky-900/60 text-slate-300' : 'hover:bg-sky-100 text-slate-600'
          }`}
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>

        {showVolume && (
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVolume(v);
              if (v > 0 && isMuted) setIsMuted(false);
            }}
            aria-label="Music volume"
            className="hidden sm:block w-14 h-1 accent-emerald-600 cursor-pointer mr-1"
          />
        )}
      </div>
    </div>
  );
}

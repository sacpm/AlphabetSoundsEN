export type LetterType = 'vowel' | 'consonant';

export type PlaybackState = 'idle' | 'playing';

export interface LetterEntry {
  /** Unique key, e.g. "a", "b", "y-consonant", "y-vowel" */
  id: string;
  /** The display character (always lowercase): "a", "b", etc. */
  letter: string;
  /** Spoken letter name: "A", "B", etc. */
  name: string;
  /** Vowel or consonant */
  type: LetterType;
  /** Phonetic sound text for TTS: "ah", "buh", etc. */
  sound: string;
  /** Example word: "apple", "baby", etc. */
  exampleWord: string;
}

export interface SpeechContent {
  segments: string[];
  lang: string;
  /** Pause in ms between short segments (< 40 chars). Defaults to 150. */
  shortPauseMs?: number;
  /** Override speech rate. Defaults to 0.9. */
  rate?: number;
}

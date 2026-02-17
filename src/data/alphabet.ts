import type { LetterEntry, SpeechContent } from '../types';

export const ALPHABET_DATA: LetterEntry[] = [
  { id: 'a', letter: 'a', name: 'A', type: 'vowel', sound: 'ah', exampleWord: 'apple' },
  { id: 'b', letter: 'b', name: 'B', type: 'consonant', sound: 'buh', exampleWord: 'baby' },
  { id: 'c', letter: 'c', name: 'C', type: 'consonant', sound: 'kuh', exampleWord: 'cat' },
  { id: 'd', letter: 'd', name: 'D', type: 'consonant', sound: 'duh', exampleWord: 'dog' },
  { id: 'e', letter: 'e', name: 'E', type: 'vowel', sound: 'eh', exampleWord: 'egg' },
  { id: 'f', letter: 'f', name: 'F', type: 'consonant', sound: 'fff', exampleWord: 'fish' },
  { id: 'g', letter: 'g', name: 'G', type: 'consonant', sound: 'guh', exampleWord: 'goat' },
  { id: 'h', letter: 'h', name: 'H', type: 'consonant', sound: 'huh', exampleWord: 'hat' },
  { id: 'i', letter: 'i', name: 'I', type: 'vowel', sound: 'ih', exampleWord: 'igloo' },
  { id: 'j', letter: 'j', name: 'J', type: 'consonant', sound: 'juh', exampleWord: 'jam' },
  { id: 'k', letter: 'k', name: 'K', type: 'consonant', sound: 'kuh', exampleWord: 'kite' },
  { id: 'l', letter: 'l', name: 'L', type: 'consonant', sound: 'lll', exampleWord: 'lion' },
  { id: 'm', letter: 'm', name: 'M', type: 'consonant', sound: 'mmm', exampleWord: 'moon' },
  { id: 'n', letter: 'n', name: 'N', type: 'consonant', sound: 'nnn', exampleWord: 'nest' },
  { id: 'o', letter: 'o', name: 'O', type: 'vowel', sound: 'aw', exampleWord: 'octopus' },
  { id: 'p', letter: 'p', name: 'P', type: 'consonant', sound: 'puh', exampleWord: 'pig' },
  { id: 'q', letter: 'q', name: 'Q', type: 'consonant', sound: 'kwuh', exampleWord: 'queen' },
  { id: 'r', letter: 'r', name: 'R', type: 'consonant', sound: 'rrr', exampleWord: 'rabbit' },
  { id: 's', letter: 's', name: 'S', type: 'consonant', sound: 'sss', exampleWord: 'sun' },
  { id: 't', letter: 't', name: 'T', type: 'consonant', sound: 'tuh', exampleWord: 'turtle' },
  { id: 'u', letter: 'u', name: 'U', type: 'vowel', sound: 'uh', exampleWord: 'umbrella' },
  { id: 'v', letter: 'v', name: 'V', type: 'consonant', sound: 'vvv', exampleWord: 'van' },
  { id: 'w', letter: 'w', name: 'W', type: 'consonant', sound: 'wuh', exampleWord: 'water' },
  { id: 'x', letter: 'x', name: 'X', type: 'consonant', sound: 'ks', exampleWord: 'fox' },
  { id: 'y-consonant', letter: 'y', name: 'Y', type: 'consonant', sound: 'yuh', exampleWord: 'yarn' },
  { id: 'y-vowel', letter: 'y', name: 'Y', type: 'vowel', sound: 'ih', exampleWord: 'gym' },
  { id: 'z', letter: 'z', name: 'Z', type: 'consonant', sound: 'zzz', exampleWord: 'zebra' },
];

/**
 * Build a SpeechContent object for a letter entry.
 * Produces 3 segments: "The letter [name]" → "[sound]" → "[example word]"
 */
export function buildSpeechContent(entry: LetterEntry): SpeechContent {
  return {
    segments: [
      `The letter ${entry.name}.`,
      entry.sound,
      entry.exampleWord,
    ],
    lang: 'en-US',
    rate: 0.9,
    shortPauseMs: 600,
  };
}

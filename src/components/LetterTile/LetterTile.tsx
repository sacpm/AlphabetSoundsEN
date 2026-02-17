import type { LetterEntry } from '../../types';
import './LetterTile.css';

interface LetterTileProps {
  entry: LetterEntry;
  isActive: boolean;
  onClick: () => void;
}

export function LetterTile({ entry, isActive, onClick }: LetterTileProps) {
  const tileClass = [
    'letter-tile',
    `letter-tile--${entry.type}`,
    isActive ? 'letter-tile--active' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      className={tileClass}
      onClick={onClick}
      aria-label={`Letter ${entry.name}, ${entry.type}. Says ${entry.sound}, like ${entry.exampleWord}`}
    >
      <span className="letter-tile__letter">{entry.letter}</span>
      <span className="letter-tile__word">{entry.exampleWord}</span>
    </button>
  );
}

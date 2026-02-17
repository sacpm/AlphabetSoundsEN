import type { LetterEntry } from '../../types';
import { LetterTile } from '../LetterTile/LetterTile';
import './LetterGrid.css';

interface LetterGridProps {
  letters: LetterEntry[];
  activeKey: string | null;
  onTileClick: (entry: LetterEntry) => void;
}

export function LetterGrid({ letters, activeKey, onTileClick }: LetterGridProps) {
  return (
    <div className="letter-grid">
      {letters.map((entry) => (
        <LetterTile
          key={entry.id}
          entry={entry}
          isActive={activeKey === entry.id}
          onClick={() => onTileClick(entry)}
        />
      ))}
    </div>
  );
}

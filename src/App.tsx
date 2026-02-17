import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { ALPHABET_DATA, buildSpeechContent } from './data/alphabet';
import { Robot } from './components/Robot/Robot';
import { LetterGrid } from './components/LetterGrid/LetterGrid';
import type { LetterEntry } from './types';
import './App.css';

function App() {
  const speech = useSpeechSynthesis();

  const handleTileClick = (entry: LetterEntry) => {
    if (speech.activeKey === entry.id) {
      speech.stop();
    } else {
      speech.speak(buildSpeechContent(entry), entry.id);
    }
  };

  return (
    <div className="app">
      <Robot isSpeaking={speech.playbackState === 'playing'} />
      <h1 className="app__title">Walter's Alphabet Sounds</h1>
      <p className="app__subtitle">Tap a letter to hear its sound!</p>
      <LetterGrid
        letters={ALPHABET_DATA}
        activeKey={speech.activeKey}
        onTileClick={handleTileClick}
      />
    </div>
  );
}

export default App;

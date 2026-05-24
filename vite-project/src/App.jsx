
import './App.css'

import { useState } from 'react';
import TitleScreen from './components/TitleScreen/TitleScreen';
import BlackjackGame from './games/BlackjackGame/BlackjackGame';

function App() {
  // 現在の画面を管理するステート ('title' | 'poker' | 'blackjack')
  const [screen, setScreen] = useState('title');

  return (
    <div>
      {/* 1. タイトル画面 */}
      {screen === 'title' && (
        <TitleScreen onSelectGame={(gameMode) => setScreen(gameMode)} />
      )}

      {/* 2. ポーカー画面（今後同じように切り離します） */}
      {screen === 'poker' && (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>💥 身長 × ポーカー（開発中）</h2>
          <button onClick={() => setScreen('title')} style={{ padding: '10px 20px', fontSize: '16px' }}>
            タイトルに戻る
          </button>
        </div>
      )}

      {/* 3. ブラックジャック画面（切り離し完了！） */}
      {screen === 'blackjack' && (
        <BlackjackGame onBackToTitle={() => setScreen('title')} />
      )}
    </div>
  );
}

export default App;
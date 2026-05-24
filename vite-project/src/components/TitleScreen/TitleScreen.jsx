import styles from './TitleScreen.module.css';

function TitleScreen({ onSelectGame }) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>PokeScale</h1>
      <p className={styles.subtitle}>〜 ポケモンのサイズで勝負！ 〜</p>

      <div className={styles.menuArea}>
        {/* ボタンを押したときに、親から渡された関数を実行して画面を切り替える */}
        <button 
          className={`${styles.gameBtn} ${styles.poker}`}
          onClick={() => onSelectGame('poker')}
        >
          💥 身長 × ポーカー
          <span className={styles.description}>タイプボーナスを狙え！</span>
        </button>

        <button 
          className={`${styles.gameBtn} ${styles.blackjack}`}
          onClick={() => onSelectGame('blackjack')}
        >
          ⚖️ 重さ × ブラックジャック
          <span className={styles.description}>目標の体重を目指してドロー！</span>
        </button>
      </div>
    </div>
  );
}

export default TitleScreen;
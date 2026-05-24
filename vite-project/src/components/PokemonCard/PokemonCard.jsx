// スタイルをインポート
import styles from './PokemonCard.module.css';

// 親コンポーネント（Appや各ゲーム）からポケモンのデータを受け取る
function PokemonCard({ pokemon }) {
  if (!pokemon) return null;

  // 伝説かどうかに応じてクラス名を動的に結合する
  const cardClass = pokemon.isLegendary 
    ? `${styles.card} ${styles.legendary}` 
    : styles.card;

  return (
    <div className={cardClass}>
      <img src={pokemon.image} alt={pokemon.name} className={styles.pokemonImg} />
      <h2 className={styles.pokemonName}>{pokemon.name}</h2>
      
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.label}>身長</span>
          <span className={styles.value}>{pokemon.height} m</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.label}>体重</span>
          <span className={styles.value}>{pokemon.weight} kg</span>
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;
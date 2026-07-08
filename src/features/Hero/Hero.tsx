import React from 'react';
import styles from './Hero.module.css';
import { Button } from '../../components/Button/Button';
import { useCryptoData } from '../CryptoTracker/hooks/useCryptoData';

export const Hero: React.FC = () => {
  const { data, loading } = useCryptoData();

  // Функция для плавного скролла к элементам по ID
  const handleScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Мониторинг курсов крипты <br />
          <span>в реальном времени</span>
        </h1>
        <p className={styles.description}>
          Отслеживайте актуальную стоимость криптовалют напрямую с биржи. Быстрый онлайн-калькулятор, точные котировки BTC, ETH и популярных токенов без задержек и лишних библиотек.
        </p>
        <div className={styles.actions}>
          <Button variant="primary" onClick={() => handleScroll('converter')}>
            Начать торговлю
          </Button>
          <Button variant="secondary" onClick={() => handleScroll('markets')}>
            Смотреть рынки
          </Button>
        </div>
      </div>

      <div className={styles.cardsContainer}>
        {loading ? (
          <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px' }}>
            Загрузка котировок...
          </div>
        ) : (
          data.map((coin) => (
            <div key={coin.symbol} className={styles.cryptoCard}>
              <div className={styles.coinInfo}>
                <div>
                  <div className={styles.coinName}>{coin.name}</div>
                  <div className={styles.coinSymbol}>{coin.symbol}</div>
                </div>
              </div>
              <div className={styles.coinMeta}>
                <div className={styles.price}>{coin.price}</div>
                <div className={`${styles.change} ${coin.isPositive ? styles.positive : styles.negative}`}>
                  {coin.change}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};


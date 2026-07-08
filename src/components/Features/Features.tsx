import React from 'react';
import styles from './Features.module.css';

export const Features: React.FC = () => {
  return (
    <section id="features" className={styles.featuresSection}>
      <h2 className={styles.title}>Почему выбирают CryptoPulse</h2>
      // Обнови блок с карточками, чтобы ключи были точнее:
<div className={styles.grid}>
  <div className={styles.card}>
    <span className={styles.icon}>⚡</span>
    <h3 className={styles.cardTitle}>Мгновенный расчет</h3>
    <p className={styles.cardDescription}>
      Максимальная скорость загрузки благодаря чистому коду на React и TypeScript. Никаких подвисаний интерфейса.
    </p>
  </div>
  <div className={styles.card}>
    <span className={styles.icon}>🔒</span>
    <h3 className={styles.cardTitle}>Надежный трекер</h3>
    <p className={styles.cardDescription}>
      Безопасная кастомная архитектура Web3 без использования сторонних плагинов обеспечивает полную защиту данных.
    </p>
  </div>
  <div className={styles.card}>
    <span className={styles.icon}>📈</span>
    <h3 className={styles.cardTitle}>Прямое API Binance</h3>
    <p className={styles.cardDescription}>
      Точный конвертер криптовалют, обновляющий котировки каждую секунду напрямую с серверов крупнейшей биржи.
    </p>
  </div>
</div>
    </section>
  );
};


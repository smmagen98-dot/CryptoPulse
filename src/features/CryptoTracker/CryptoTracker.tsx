import React from 'react';
import styles from './CryptoTracker.module.css';
import { useCryptoData } from './hooks/useCryptoData';

export const CryptoTracker: React.FC = () => {
  const { data, loading } = useCryptoData();

  return (
    <section id="markets" className={styles.marketsSection}>
<h2 className={styles.title}>Курсы криптовалют онлайн</h2>
      
      <div className={styles.tableWrapper}>
        {loading ? (
          <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
            Загрузка котировок...
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Валюта</th>
                <th>Цена</th>
                <th>Изменение (24ч)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((coin) => (
                <tr key={coin.symbol}>
                  <td>
                    <span className={styles.coinName}>{coin.name}</span>
                    <span className={styles.coinSymbol}>{coin.symbol}</span>
                  </td>
                  <td className={styles.price}>{coin.price}</td>
                  <td className={`${styles.change} ${coin.isPositive ? styles.positive : styles.negative}`}>
                    {coin.change}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};


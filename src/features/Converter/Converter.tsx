import React, { useState, useEffect } from 'react';
import styles from './Converter.module.css';
import { useCryptoData } from '../CryptoTracker/hooks/useCryptoData';

export const Converter: React.FC = () => {
  const { data, loading } = useCryptoData();
  const [cryptoAmount, setCryptoAmount] = useState<string>('1');
  const [selectedCoin, setSelectedCoin] = useState<string>('BTC');
  const [usdtAmount, setUsdtAmount] = useState<string>('0');

  useEffect(() => {
    if (loading || data.length === 0) return;

    // Ищем нужную монету в живых данных
    const coinSymbol = selectedCoin === 'BTC' ? 'BTC / USDT' : 'ETH / USDT';
    const coin = data.find((c) => c.symbol === coinSymbol);

    if (coin) {
      // Очищаем строку цены от знака $ и запятых, чтобы превратить в число
      const rawPrice = parseFloat(coin.price.replace(/[^0-9.-]+/g, ''));
      const amount = parseFloat(cryptoAmount) || 0;
      
      const result = amount * rawPrice;
      setUsdtAmount(result.toLocaleString('en-US', { maximumFractionDigits: 2 }));
    }
  }, [cryptoAmount, selectedCoin, data, loading]);

  return (
    <section id="converter" className={styles.converterSection}>
      <h2 className={styles.title}>Быстрый конвертер</h2>
      <p className={styles.subtitle}>Рассчитайте стоимость активов мгновенно по ценам реального времени</p>

      <div className={styles.converterCard}>
        {/* Инпут криптовалюты */}
        <div className={styles.inputGroup}>
          <label className={styles.label}>Отдаете</label>
          <div className={styles.inputWrapper}>
            <input
              type="number"
              className={styles.input}
              value={cryptoAmount}
              onChange={(e) => setCryptoAmount(e.target.value)}
              placeholder="0.00"
              min="0"
            />
            <select
              className={styles.select}
              value={selectedCoin}
              onChange={(e) => setSelectedCoin(e.target.value)}
            >
              <option value="BTC">BTC</option>
              <option value="ETH">ETH</option>
            </select>
          </div>
        </div>

        {/* Инпут USDT */}
        <div className={styles.inputGroup}>
          <label className={styles.label}>Получаете (расчетно)</label>
          <div className={styles.inputWrapper}>
            <input
              type="text"
              className={styles.input}
              value={loading ? 'Загрузка курса...' : usdtAmount}
              readOnly
            />
            <span className={styles.select} style={{ cursor: 'default' }}>USDT</span>
          </div>
        </div>

        {!loading && (
          <div className={styles.resultText}>
            1 {selectedCoin} = {data.find(c => c.symbol.startsWith(selectedCoin))?.price}
          </div>
        )}
      </div>
    </section>
  );
};


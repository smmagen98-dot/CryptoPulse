import { useState, useEffect } from 'react';
import { CoinData } from '../../../types/market';

export const useCryptoData = () => {
  const [data, setData] = useState<CoinData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        // Запрашиваем 5 топовых монет: BTC, ETH, BNB, SOL, XRP
        const symbols = '["BTCUSDT","ETHUSDT","BNBUSDT","SOLUSDT","XRPUSDT"]';
        const response = await fetch(
          `https://api.binance.com/api/v3/ticker/24hr?symbols=${symbols}`
        );
        const json = await response.json();

        // Карта для красивых названий монет
        const coinNames: { [key: string]: string } = {
          BTCUSDT: 'Bitcoin',
          ETHUSDT: 'Ethereum',
          BNBUSDT: 'BNB',
          SOLUSDT: 'Solana',
          XRPUSDT: 'Ripple'
        };

        const formattedData: CoinData[] = json.map((coin: any) => {
          const price = parseFloat(coin.lastPrice);
          const change = parseFloat(coin.priceChangePercent);
          
          return {
            name: coinNames[coin.symbol] || coin.symbol,
            symbol: coin.symbol.replace('USDT', ' / USDT'),
            // Для дешевых монет (Ripple) оставляем 4 знака после запятой, для остальных 2
            price: price.toLocaleString('en-US', { 
              style: 'currency', 
              currency: 'USD', 
              maximumFractionDigits: price < 2 ? 4 : 2 
            }),
            change: `${change > 0 ? '+' : ''}${change.toFixed(2)}%`,
            isPositive: change >= 0
          };
        });

        setData(formattedData);
        setLoading(false);
      } catch (error) {
        console.error('Ошибка при загрузке курсов криптовалют:', error);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 5000);
    return () => clearInterval(interval);
  }, []);

  return { data, loading };
};

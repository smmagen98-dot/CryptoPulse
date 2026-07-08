import React from 'react';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        © {new Date().getFullYear()} <span>CryptoPulse</span>. Все права защищены. Разработано на React + TS.
      </p>
    </footer>
  );
};

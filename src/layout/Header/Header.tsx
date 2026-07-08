import React from 'react';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  // Функция для плавного скролла к нужной секции
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault(); // Отменяем стандартное поведение ссылки в браузере
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth', // Делает прокрутку плавной
        block: 'start',     // Скроллит к началу секции
      });
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        Crypto <span>Pulse</span>
      </div>
      <nav className={styles.nav}>
        <a href="#hero" onClick={(e) => handleScroll(e, 'hero')}>Главная</a>
        <a href="#markets" onClick={(e) => handleScroll(e, 'markets')}>Рынки</a>
        <a href="#features" onClick={(e) => handleScroll(e, 'features')}>Преимущества</a>
        <a href="#converter" onClick={(e) => handleScroll(e, 'converter')}>Конвертер</a>
      </nav>
    </header>
  );
};


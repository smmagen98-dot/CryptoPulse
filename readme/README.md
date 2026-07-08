src/
├── assets/              # Статика: svg-иконки, изображения, шрифты
│   └── icons/
├── components/          # UI-компоненты общего назначения (Atomic Design)
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.module.css
│   │   └── types.ts
│   ├── Input/
│   └── Card/
├── features/            # Крупные бизнес-блоки (фичи) лендинга
│   ├── CryptoTracker/   # Пример: интерактивный трекер курсов
│   │   ├── components/  # Внутренние компоненты этой фичи (напр. CryptoRow)
│   │   ├── hooks/       # Кастомные хуки для логики (напр. useCryptoData)
│   │   ├── CryptoTracker.tsx
│   │   └── CryptoTracker.module.css
│   └── Converter/       # Пример: калькулятор/конвертер валют
├── layout/              # Глобальная обвязка страницы
│   ├── Header/
│   ├── Footer/
│   └── Layout.tsx
├── styles/              # Глобальные стили и переменные
│   ├── variables.css    # Цвета, шрифты, отступы (CSS Variables)
│   └── global.css       # Сброс стилей (reset.css)
├── types/               # Общие типы и интерфейсы TypeScript
│   └── market.ts
└── App.tsx


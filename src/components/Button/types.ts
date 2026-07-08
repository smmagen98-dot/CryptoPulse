import { ButtonHTMLAttributes, ReactNode } from 'react';

// Строго ограничиваем варианты внешнего вида кнопки
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

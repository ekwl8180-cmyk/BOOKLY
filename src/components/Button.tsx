import type { ReactNode } from 'react';
import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: 'gold' | 'subtle' | 'ghost'; full?: boolean };
export function Button({ children, variant = 'gold', full = false, className = '', ...props }: Props) {
  return <button className={`button button-${variant}${full ? ' button-full' : ''} ${className}`} {...props}>{children}</button>;
}

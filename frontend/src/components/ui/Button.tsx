import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

const baseClasses = `
  relative inline-flex items-center justify-center font-medium cursor-pointer
  rounded-full transition-all duration-200 
  focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#4c6ee6] focus-visible:ring-offset-2
  disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
  min-h-[44px]
`;

const variants = {
  primary: `
    bg-[#17171c] text-white
    hover:bg-[#003c33]
  `,
  secondary: `
    bg-transparent text-[#17171c] underline underline-offset-4 decoration-[#d1d5db]
    hover:decoration-[#17171c]
    min-h-[auto]
  `,
  outline: `
    border border-[#17171c] text-[#17171c] bg-transparent
    hover:bg-[#17171c] hover:text-white
  `,
  ghost: `
    text-[#6b7280] hover:text-[#212121] hover:bg-[#eeece7]
  `,
};

const sizes = {
  sm: 'px-4 py-2 text-sm gap-1.5 min-h-[36px]',
  md: 'px-6 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-base gap-2.5',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  disabled = false,
  className = '',
  onClick,
  icon,
  iconPosition = 'right',
}: ButtonProps) {
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`
    .replace(/\s+/g, ' ')
    .trim();

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="flex-shrink-0" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex-shrink-0" aria-hidden="true">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick}
    >
      {content}
    </button>
  );
}

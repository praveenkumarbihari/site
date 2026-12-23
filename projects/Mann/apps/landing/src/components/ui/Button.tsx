import Link from 'next/link';

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'support' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
};

const variants = {
  primary: 'bg-mann-orange text-white hover:bg-mann-orange-hover shadow-lg shadow-mann-orange/20',
  secondary: 'border border-white/20 bg-transparent text-white hover:bg-white/5',
  support: 'bg-mann-magenta text-white hover:bg-mann-magenta-hover shadow-lg shadow-mann-magenta/20',
  ghost: 'text-white/70 hover:text-white',
};

export function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  onClick,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

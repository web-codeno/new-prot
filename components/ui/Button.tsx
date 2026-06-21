import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  const baseStyles = {
    fontWeight: '600',
    border: 'none',
    borderRadius: '0.375rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  };

  const variants = {
    primary: {
      ...baseStyles,
      backgroundColor: '#00D4AA',
      color: '#0A0A0B',
    },
    secondary: {
      ...baseStyles,
      backgroundColor: '#1E1E22',
      color: '#F0F0F5',
      border: '1px solid #1E1E22',
    },
    outline: {
      ...baseStyles,
      backgroundColor: 'transparent',
      color: '#00D4AA',
      border: '1px solid #00D4AA',
    },
  };

  const sizes = {
    sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
    md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
    lg: { padding: '1rem 2rem', fontSize: '1.125rem' },
  };

  return (
    <button
      style={{
        ...variants[variant],
        ...sizes[size],
      }}
      {...props}
    />
  );
}

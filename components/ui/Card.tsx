import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'border';
}

export function Card({
  variant = 'default',
  className,
  ...props
}: CardProps) {
  const variants = {
    default: {
      backgroundColor: '#111113',
      border: '1px solid #1E1E22',
      borderRadius: '0.5rem',
      padding: '1.5rem',
    },
    glass: {
      backdropFilter: 'blur(12px)',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '0.5rem',
      padding: '1.5rem',
    },
    border: {
      backgroundColor: 'transparent',
      border: '1px solid #1E1E22',
      borderRadius: '0.5rem',
      padding: '1.5rem',
    },
  };

  return <div style={variants[variant]} {...props} />;
}

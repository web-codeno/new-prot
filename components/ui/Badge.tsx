import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'success' | 'error' | 'warning';
}

export function Badge({ variant = 'primary', className, ...props }: BadgeProps) {
  const variants = {
    primary: { backgroundColor: '#00D4AA', color: '#0A0A0B' },
    success: { backgroundColor: '#00C48C', color: '#0A0A0B' },
    error: { backgroundColor: '#FF4D4F', color: '#fff' },
    warning: { backgroundColor: '#FFA500', color: '#0A0A0B' },
  };

  return (
    <span
      style={{
        padding: '0.25rem 0.75rem',
        borderRadius: '0.25rem',
        fontSize: '0.8rem',
        fontWeight: '600',
        ...variants[variant],
      }}
      {...props}
    />
  );
}

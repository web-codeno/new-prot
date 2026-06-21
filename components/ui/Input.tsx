import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#F0F0F5', fontSize: '0.95rem' }}>
          {label}
        </label>
      )}
      <input
        style={{
          width: '100%',
          padding: '0.75rem',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          border: error ? '1px solid #FF4D4F' : '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '0.375rem',
          color: '#F0F0F5',
          fontFamily: 'inherit',
          fontSize: 'inherit',
        }}
        {...props}
      />
      {error && (
        <p style={{ color: '#FF4D4F', fontSize: '0.85rem', marginTop: '0.25rem' }}>
          {error}
        </p>
      )}
    </div>
  );
}

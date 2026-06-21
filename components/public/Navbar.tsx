'use client';

import { useState } from 'react';
import { NAVIGATION_LINKS } from '@/lib/constants';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      backdropFilter: 'blur(12px)',
      backgroundColor: 'rgba(10, 10, 11, 0.8)',
      borderBottom: '1px solid rgba(30, 30, 34, 0.5)',
      zIndex: 50,
      padding: '1rem 0',
    }}>
      <div className="container-max" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="/" style={{ fontSize: '1.5rem', fontWeight: '700', color: '#00D4AA', textDecoration: 'none' }}>
          Nexify
        </a>

        {/* Desktop Navigation */}
        <div style={{ display: 'none', gap: '2rem' }} className="md:flex">
          {NAVIGATION_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: '#F0F0F5',
                textDecoration: 'none',
                fontSize: '0.95rem',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#00D4AA')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#F0F0F5')}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <button
          style={{
            backgroundColor: '#00D4AA',
            color: '#0A0A0B',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.375rem',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 0 30px #00D4AA33';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          Get Free Consultation
        </button>
      </div>
    </nav>
  );
}

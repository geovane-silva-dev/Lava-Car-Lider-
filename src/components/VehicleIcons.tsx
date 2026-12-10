import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Ícone vetorial dedicado para Caminhonete (Pick-up com caçamba aberta)
 */
export const PickupIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Cabine e capô dianteiro + caçamba traseira */}
    <path d="M1 14V11.5C1 10.7 1.6 10 2.4 10H9V7.2C9 6.5 9.5 6 10.2 6H14.8C15.5 6 16.1 6.4 16.4 7L18.2 10H21.2C22.2 10 23 10.8 23 11.8V14.5C23 15.3 22.3 16 21.5 16H19.5" />
    {/* Linha entre rodas */}
    <path d="M8.5 16H14.5" />
    {/* Para-choque traseiro */}
    <path d="M1 14C1 15.1 1.9 16 3 16H3.5" />
    {/* Janela da cabine */}
    <path d="M11 10V7.8H14.5L16 10H11Z" />
    {/* Rodas */}
    <circle cx="6" cy="16.5" r="2.2" />
    <circle cx="17" cy="16.5" r="2.2" />
  </svg>
);

/**
 * Ícone vetorial dedicado para SUV
 */
export const SuvIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M2 14V10.5C2 9.8 2.4 9.2 3 8.9L4.6 6.7C5 6.2 5.6 6 6.2 6H14.8C15.6 6 16.3 6.4 16.7 7.1L18.5 10H21C22.1 10 23 10.9 23 12V14.5C23 15.3 22.3 16 21.5 16H19.5" />
    <path d="M8.5 16H14.5" />
    <path d="M2 14C2 15.1 2.9 16 4 16H4" />
    <path d="M5.5 10L6.6 7.8H14.6L16.1 10H5.5Z" />
    <line x1="10.5" y1="7.8" x2="10.5" y2="10" />
    <circle cx="6.2" cy="16.5" r="2.2" />
    <circle cx="17" cy="16.5" r="2.2" />
  </svg>
);

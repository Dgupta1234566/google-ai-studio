import React from 'react';
import { CLIENTS } from '../data/catalog';

interface ClientLogoProps {
  clientId: string;
  size?: 'md' | 'lg' | 'xl';
}

export function ClientLogo({ clientId, size = 'lg' }: ClientLogoProps) {
  const client = CLIENTS.find((c) => c.id === clientId);
  if (!client) {
    return null;
  }

  const isPortraitOrSquare =
    clientId === 'sbl' || clientId === 'apollo-pharmacy' || clientId === 'thrive-co';

  const sizeClass =
    size === 'xl'
      ? isPortraitOrSquare
        ? 'w-full h-full max-h-32 max-w-[210px] object-contain'
        : 'w-full h-full max-h-24 max-w-[275px] object-contain'
      : size === 'lg'
        ? isPortraitOrSquare
          ? 'w-full h-full max-h-24 max-w-[165px] object-contain'
          : 'w-full h-full max-h-16 max-w-[205px] object-contain'
        : isPortraitOrSquare
          ? 'w-full h-full max-h-16 max-w-[125px] object-contain'
          : 'w-full h-full max-h-12 max-w-[160px] object-contain';

  return (
    <img
      src={client.logo}
      alt={`${client.name} logo`}
      className={sizeClass}
      decoding="async"
    />
  );
}

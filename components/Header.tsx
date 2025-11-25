import React from 'react';
import { ImageIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="text-center w-full max-w-2xl">
      <div className="flex items-center justify-center gap-4 mb-4">
        <ImageIcon className="w-10 h-10 text-purple-400" />
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
          Carrossel Fusion
        </h1>
      </div>
      <p className="text-md sm:text-lg text-gray-400">
        Junte as imagens do seu carrossel do Instagram em um panorama único.
      </p>
       <p className="text-sm text-gray-500 mt-2">
        Observação: Devido às regras de privacidade do Instagram, você precisa baixar e enviar as imagens.
      </p>
    </header>
  );
};

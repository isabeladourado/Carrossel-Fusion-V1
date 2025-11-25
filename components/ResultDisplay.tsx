import React from 'react';
import { DownloadIcon, ResetIcon } from './icons';

interface ResultDisplayProps {
  imageUrl: string;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, onReset }) => {
  return (
    <div className="w-full flex flex-col items-center gap-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-center text-gray-200">Sua imagem unida está pronta!</h2>
      <div className="w-full overflow-x-auto p-4 bg-gray-800/50 rounded-lg shadow-2xl">
        <img src={imageUrl} alt="Stitched carousel" className="max-h-80 mx-auto rounded-md" />
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <a
          href={imageUrl}
          download="stitched-carousel.png"
          className="w-full sm:w-auto px-6 py-3 bg-green-500 text-white font-bold rounded-lg shadow-lg hover:bg-green-600 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <DownloadIcon />
          Baixar Imagem
        </a>
        <button
          onClick={onReset}
          className="w-full sm:w-auto px-6 py-3 bg-gray-600 text-white font-bold rounded-lg shadow-lg hover:bg-gray-700 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <ResetIcon />
          Começar de Novo
        </button>
      </div>
    </div>
  );
};

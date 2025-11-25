import React, { useState, useCallback, useMemo, useRef } from 'react';
import { UploadIcon, StitchIcon, LoadingSpinner, ResetIcon } from './icons';

interface ImageUploaderProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  onStitch: () => void;
  isLoading: boolean;
  error: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ files, onFilesChange, onStitch, isLoading, error }) => {
  const [isDragging, setIsDragging] = useState(false);
  
  // Refs for drag-and-drop reordering
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);
  
  // State to force re-render for visual feedback
  const [_, setForceUpdate] = useState(0);

  const previews = useMemo(() => {
    return files.map(file => ({ url: URL.createObjectURL(file), file }));
  }, [files]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      onFilesChange(newFiles);
    }
  };

  const handleDropUpload = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
       const newFiles = Array.from(event.dataTransfer.files).filter((file: File) => file.type.startsWith('image/'));
       onFilesChange(newFiles);
    }
  }, [onFilesChange]);

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleSort = () => {
    if (dragItem.current === null || dragOverItem.current === null || dragItem.current === dragOverItem.current) {
        dragItem.current = null;
        dragOverItem.current = null;
        setForceUpdate(c => c + 1);
        return;
    }

    const filesCopy = [...files];
    const draggedItemContent = filesCopy.splice(dragItem.current, 1)[0];
    filesCopy.splice(dragOverItem.current, 0, draggedItemContent);
    
    dragItem.current = null;
    dragOverItem.current = null;
    
    onFilesChange(filesCopy);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <label
        htmlFor="file-upload"
        onDrop={handleDropUpload}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        className={`w-full p-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-colors duration-300 cursor-pointer 
        ${isDragging ? 'border-purple-400 bg-gray-800' : 'border-gray-600 hover:border-purple-400 hover:bg-gray-800'}`}
      >
        <input id="file-upload" name="file-upload" type="file" multiple accept="image/*" className="sr-only" onChange={handleFileChange} disabled={isLoading} />
        <UploadIcon className="w-12 h-12 text-gray-500 mb-4" />
        <p className="text-gray-300 font-semibold">Arraste e solte suas imagens aqui</p>
        <p className="text-gray-500 text-sm mt-1">ou clique para procurar</p>
      </label>

      {previews.length > 0 && (
        <div className="w-full">
          <h3 className="text-lg font-semibold text-gray-300 mb-3">Organizar Imagens ({previews.length}) <span className="text-sm text-gray-500 font-normal">- Arraste para reordenar</span></h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4 bg-gray-800/50 rounded-lg">
            {previews.map(({url, file}, index) => (
              <div
                key={file.name + index}
                draggable
                onDragStart={() => (dragItem.current = index)}
                onDragEnter={() => {
                  dragOverItem.current = index;
                  setForceUpdate(c => c + 1);
                }}
                onDragEnd={handleSort}
                onDragOver={(e) => e.preventDefault()}
                className={`relative aspect-square transition-all duration-200 ease-in-out cursor-grab active:cursor-grabbing
                  ${dragItem.current === index ? 'opacity-40 scale-95' : 'opacity-100'}
                `}
              >
                <img
                  src={url}
                  alt={`preview ${file.name}`}
                  className="w-full h-full object-cover rounded-md shadow-lg pointer-events-none"
                />
                {dragOverItem.current === index && dragItem.current !== index && (
                  <div className="absolute inset-0 border-2 border-purple-500 rounded-md pointer-events-none bg-purple-500/20"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {error && <p className="text-red-400 text-center">{error}</p>}
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
        <button
          onClick={onStitch}
          disabled={isLoading || files.length < 2}
          className="px-8 py-3 bg-purple-600 text-white font-bold rounded-lg shadow-lg hover:bg-purple-700 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <LoadingSpinner />
              Juntando...
            </>
          ) : (
            <>
              <StitchIcon />
              Unir todas as imagens
            </>
          )}
        </button>

        {files.length > 0 && (
           <button
             onClick={() => onFilesChange([])}
             disabled={isLoading}
             className="px-6 py-3 bg-gray-600 text-white font-bold rounded-lg shadow-lg hover:bg-gray-700 transition-all duration-300 flex items-center gap-2 disabled:bg-gray-500 disabled:cursor-not-allowed"
           >
             <ResetIcon />
             Limpar tudo
           </button>
        )}
      </div>
    </div>
  );
};
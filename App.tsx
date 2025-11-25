import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { Footer } from './components/Footer';
import { stitchImagesHorizontally } from './services/imageStitcher';

const App: React.FC = () => {
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [stitchedImage, setStitchedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleStitchImages = useCallback(async () => {
    if (imageFiles.length < 2) {
      setError('Please select at least two images to stitch.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const stitchedImageUrl = await stitchImagesHorizontally(imageFiles);
      setStitchedImage(stitchedImageUrl);
    } catch (err) {
      setError('Failed to stitch images. Please ensure you have selected valid image files.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [imageFiles]);

  const handleReset = () => {
    setImageFiles([]);
    setStitchedImage(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col font-sans">
      <div className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <Header />
        <main className="w-full max-w-4xl mt-8">
          {stitchedImage ? (
            <ResultDisplay imageUrl={stitchedImage} onReset={handleReset} />
          ) : (
            <ImageUploader
              files={imageFiles}
              onFilesChange={setImageFiles}
              onStitch={handleStitchImages}
              isLoading={isLoading}
              error={error}
            />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;

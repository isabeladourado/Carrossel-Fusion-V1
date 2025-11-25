
/**
 * Loads an image file and returns an HTMLImageElement.
 * @param file The image file to load.
 * @returns A promise that resolves with the loaded HTMLImageElement.
 */
const loadImage = (file: File): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load image: ${file.name}. Is it a valid image file?`));
    };
    img.src = url;
  });
};

/**
 * Stitches multiple images together horizontally into a single image.
 * @param files An array of image files to stitch.
 * @returns A promise that resolves with the data URL of the stitched image.
 */
export const stitchImagesHorizontally = async (files: File[]): Promise<string> => {
  if (files.length === 0) {
    throw new Error('No images provided to stitch.');
  }

  const loadedImages = await Promise.all(files.map(loadImage));

  const totalWidth = loadedImages.reduce((sum, img) => sum + img.width, 0);
  const maxHeight = Math.max(...loadedImages.map(img => img.height));

  const canvas = document.createElement('canvas');
  canvas.width = totalWidth;
  canvas.height = maxHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not get canvas context.');
  }
  
  // Optional: Fill background for images with transparency
  ctx.fillStyle = '#FFFFFF'; // or a color of your choice
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let currentX = 0;
  for (const img of loadedImages) {
    // Draw image centered vertically if heights differ
    const yOffset = (maxHeight - img.height) / 2;
    ctx.drawImage(img, currentX, yOffset);
    currentX += img.width;
  }

  return canvas.toDataURL('image/png');
};

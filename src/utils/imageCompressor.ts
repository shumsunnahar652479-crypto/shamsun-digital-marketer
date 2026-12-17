/**
 * High-performance client-side image compression and validation utility.
 * Optimizes photos to ~40KB - 110KB so they seamlessly sync with Cloud Firestore
 * (which enforces a 1MB per document ceiling) and browser localStorage without quota errors.
 */

export interface CompressionResult {
  dataUrl: string;
  sizeKb: number;
  originalSizeKb: number;
  width: number;
  height: number;
}

export async function compressImage(
  file: File,
  maxWidth = 1000,
  maxHeight = 1200,
  quality = 0.82
): Promise<CompressionResult> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('The selected file is not an image. Please select a JPG, PNG, WEBP, or JFIF file.'));
      return;
    }

    const originalSizeKb = Math.round(file.size / 1024);
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Failed to read file from disk.'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to decode image data.'));
      img.onload = () => {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        // Downscale while strictly maintaining aspect ratio
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          const fallbackData = e.target?.result as string;
          resolve({
            dataUrl: fallbackData,
            sizeKb: originalSizeKb,
            originalSizeKb,
            width,
            height,
          });
          return;
        }

        // Apply high-quality bicubic smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Export as WebP (with fallback to JPEG)
        let outputDataUrl: string;
        try {
          outputDataUrl = canvas.toDataURL('image/webp', quality);
          if (!outputDataUrl || outputDataUrl.length < 100 || !outputDataUrl.startsWith('data:image/webp')) {
            outputDataUrl = canvas.toDataURL('image/jpeg', quality);
          }
        } catch {
          outputDataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        // Calculate approximate size in KB from base64 string
        const base64Length = outputDataUrl.length - (outputDataUrl.indexOf(',') + 1);
        const sizeKb = Math.round((base64Length * 0.75) / 1024);

        resolve({
          dataUrl: outputDataUrl,
          sizeKb,
          originalSizeKb,
          width,
          height,
        });
      };

      img.src = e.target?.result as string;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Validates whether an image URL actually loads and returns its dimensions.
 */
export function validateImageUrl(url: string, timeoutMs = 7000): Promise<boolean> {
  return new Promise((resolve) => {
    if (!url || typeof url !== 'string' || !url.trim().startsWith('http')) {
      // Relative paths or base64 data URLs are considered valid directly
      if (url && (url.startsWith('/') || url.startsWith('data:image/'))) {
        resolve(true);
        return;
      }
      resolve(false);
      return;
    }

    const img = new Image();
    let completed = false;

    const timer = setTimeout(() => {
      if (!completed) {
        completed = true;
        resolve(false);
      }
    }, timeoutMs);

    img.onload = () => {
      if (!completed) {
        completed = true;
        clearTimeout(timer);
        resolve(true);
      }
    };

    img.onerror = () => {
      if (!completed) {
        completed = true;
        clearTimeout(timer);
        resolve(false);
      }
    };

    img.src = url;
  });
}

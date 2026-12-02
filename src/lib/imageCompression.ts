import { BLUEPRINT_LIMITS } from './validation';

const MAX_RAW_FILE_BYTES = 20 * 1024 * 1024; // 20MB — generous since we compress anyway
const MAX_OUTPUT_DIMENSION = 1600; // px, longest side
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MIN_QUALITY = 0.35;
const QUALITY_STEP = 0.12;

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Gagal membaca file gambar. Coba file lain.'));
    };
    img.src = objectUrl;
  });
}

/**
 * Compresses an image file in the browser and returns it as a base64 data
 * URL, small enough to store directly as a Firestore field. No upload /
 * server round-trip required.
 */
export async function compressImageToDataUrl(file: File): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error('Format gambar harus JPG, PNG, atau WEBP.');
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Ukuran file gambar terlalu besar (maksimal 20MB).');
  }

  const image = await loadImageElement(file);
  const { naturalWidth: width, naturalHeight: height } = image;
  if (!width || !height) {
    throw new Error('Gambar tidak valid atau rusak.');
  }

  const scale = Math.min(1, MAX_OUTPUT_DIMENSION / Math.max(width, height));
  const targetWidth = Math.max(1, Math.round(width * scale));
  const targetHeight = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser tidak mendukung pemrosesan gambar ini.');
  }
  ctx.drawImage(image, 0, 0, targetWidth, targetHeight);

  let quality = 0.82;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);
  while (
    dataUrl.length > BLUEPRINT_LIMITS.article.coverImageDataUrlMax &&
    quality > MIN_QUALITY
  ) {
    quality -= QUALITY_STEP;
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }

  if (dataUrl.length > BLUEPRINT_LIMITS.article.coverImageDataUrlMax) {
    throw new Error(
      'Gambar masih terlalu besar setelah dikompres. Coba gunakan foto lain atau crop lebih kecil dulu.'
    );
  }

  return dataUrl;
}

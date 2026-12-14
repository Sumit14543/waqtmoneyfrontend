export const DEFAULT_IMAGE_COMPRESS_THRESHOLD_BYTES = 1.2 * 1024 * 1024; // 1.2 MB
export const DEFAULT_IMAGE_MAX_DIMENSION = 2000;
export const DEFAULT_IMAGE_JPEG_QUALITY = 0.85;
export const DEFAULT_MAX_BATCH_BYTES = 2.5 * 1024 * 1024; // 2.5 MB
export const DEFAULT_MAX_FILES_PER_BATCH = 3;

const COMPRESSIBLE_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp)$/i;
const COMPRESSIBLE_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/pjpeg",
  "image/png",
  "image/webp",
]);

export const isCompressibleImageFile = (file: File): boolean => {
  const mime = String(file.type || "").toLowerCase();
  if (mime === "application/pdf" || mime === "image/svg+xml") return false;
  if (COMPRESSIBLE_IMAGE_MIMES.has(mime)) return true;
  if ((!mime || mime === "application/octet-stream") && COMPRESSIBLE_IMAGE_EXTENSIONS.test(file.name || "")) {
    return true;
  }
  return false;
};

const replaceExtensionWithJpg = (filename: string): string => {
  const clean = String(filename || "upload.jpg").trim();
  const withoutExt = clean.replace(/\.[^.]+$/, "");
  return `${withoutExt || "upload"}.jpg`;
};

const loadImageElement = (file: File): Promise<{ img: HTMLImageElement; cleanup: () => void }> =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, cleanup: () => URL.revokeObjectURL(objectUrl) });
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Failed to decode image for compression"));
    };
    img.src = objectUrl;
  });

export const compressImageIfNeeded = async (
  file: File,
  {
    thresholdBytes = DEFAULT_IMAGE_COMPRESS_THRESHOLD_BYTES,
    maxDimension = DEFAULT_IMAGE_MAX_DIMENSION,
    quality = DEFAULT_IMAGE_JPEG_QUALITY,
  }: {
    thresholdBytes?: number;
    maxDimension?: number;
    quality?: number;
  } = {},
): Promise<File> => {
  if (!isCompressibleImageFile(file)) {
    return file;
  }

  if (file.size <= thresholdBytes) {
    return file;
  }

  if (typeof document === "undefined" || typeof URL === "undefined") {
    return file;
  }

  try {
    const { img, cleanup } = await loadImageElement(file);
    try {
      const srcWidth = img.naturalWidth || img.width;
      const srcHeight = img.naturalHeight || img.height;
      if (!srcWidth || !srcHeight) {
        return file;
      }

      const scale = Math.min(1, maxDimension / Math.max(srcWidth, srcHeight));
      const targetWidth = Math.max(1, Math.round(srcWidth * scale));
      const targetHeight = Math.max(1, Math.round(srcHeight * scale));

      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) return file;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob((result) => resolve(result), "image/jpeg", quality);
      });

      if (!blob) return file;
      if (blob.size >= file.size && scale === 1) {
        return file;
      }

      return new File([blob], replaceExtensionWithJpg(file.name), {
        type: "image/jpeg",
        lastModified: Date.now(),
      });
    } finally {
      cleanup();
    }
  } catch {
    return file;
  }
};

export const createUploadBatches = <T extends { file: File }>(
  items: T[],
  {
    maxBatchBytes = DEFAULT_MAX_BATCH_BYTES,
    maxFilesPerBatch = DEFAULT_MAX_FILES_PER_BATCH,
  }: {
    maxBatchBytes?: number;
    maxFilesPerBatch?: number;
  } = {},
): T[][] => {
  const batches: T[][] = [];
  let currentBatch: T[] = [];
  let currentBatchBytes = 0;

  for (const item of items) {
    const fileSize = Math.max(0, item.file?.size || 0);
    const wouldExceedCount = currentBatch.length >= maxFilesPerBatch;
    const wouldExceedBytes =
      currentBatch.length > 0 && currentBatchBytes + fileSize > maxBatchBytes;

    if (wouldExceedCount || wouldExceedBytes) {
      batches.push(currentBatch);
      currentBatch = [];
      currentBatchBytes = 0;
    }

    currentBatch.push(item);
    currentBatchBytes += fileSize;
  }

  if (currentBatch.length > 0) {
    batches.push(currentBatch);
  }

  return batches;
};

export const MAX_UPLOAD_SIZE_MB = 10;
export const MAX_UPLOAD_SIZE_BYTES = MAX_UPLOAD_SIZE_MB * 1024 * 1024;

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

const PDF_TYPES = new Set(['application/pdf']);
const PDF_EXTENSIONS = ['.pdf'];

function formatSizeMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Validates an uploaded file on the client before form submission.
 * Returns a human-readable error message or null when valid.
 */
export function validateUploadFile(file: File, kind: 'image' | 'pdf'): string | null {
  const lowerName = file.name.toLowerCase();

  if (kind === 'image') {
    const validExt = IMAGE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!IMAGE_TYPES.has(file.type) || !validExt) {
      return `Unsupported file "${file.name}". Please select a JPG, PNG, or WebP image.`;
    }
  } else {
    const validExt = PDF_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!PDF_TYPES.has(file.type) || !validExt) {
      return `Unsupported file "${file.name}". Please select a valid PDF document.`;
    }
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return `File "${file.name}" is ${formatSizeMb(file.size)}, which exceeds the ${MAX_UPLOAD_SIZE_MB}MB upload limit. Please select a file of ${MAX_UPLOAD_SIZE_MB}MB or smaller.`;
  }

  return null;
}

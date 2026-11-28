import { validatePost } from './validation.js';

export function createPostPayloadFromForm(form) {
  const result = validatePost(form);
  if (!result.ok) return result;
  const { price, ...fields } = result.value;
  return { ...result, value: { ...fields, price_chf: price } };
}

export function formatChfPrice(value, language) {
  const locale = language === 'ro' ? 'ro-CH' : language === 'de' ? 'de-CH' : 'en-CH';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'CHF' }).format(value);
}

export async function uploadPhotosIfEnabled(enabled, files, upload) {
  if (!enabled || !files.length) return false;
  await upload(files);
  return true;
}

export function canShowPostImages(status, moderatorPreview = false) {
  return status === 'published' || (status === 'pending' && moderatorPreview === true);
}

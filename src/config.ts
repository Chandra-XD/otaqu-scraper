import 'dotenv/config';

const trimSlash = (url: string) => url.trim().replace(/\/$/, '');

/** Domain resmi saat ini. Bisa diganti lewat env BASEURL kalau domain pindah lagi. */
export const BASEURL = trimSlash(process.env.BASEURL ?? 'https://otakudesu.show');

/** Mirror cadangan, dipakai hanya kalau domain utama menolak request (mis. 403). */
export const FALLBACK_BASEURLS = (process.env.FALLBACK_BASEURLS ?? 'https://otakudesu.site')
  .split(',')
  .map(trimSlash)
  .filter(Boolean);

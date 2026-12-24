import axios from 'axios';
import { BASEURL, FALLBACK_BASEURLS } from './config.js';

const headers = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7'
};

/**
 * Ambil HTML dari domain utama. Kalau ditolak (403/429) atau gagal,
 * coba mirror cadangan satu per satu supaya API tetap hidup
 * saat domain utama memblokir IP server.
 */
export const fetchHtml = async (path: string): Promise<string> => {
  const bases = [BASEURL, ...FALLBACK_BASEURLS.filter((base) => base !== BASEURL)];
  let lastError: unknown;
  for (const base of bases) {
    try {
      const response = await axios.get<string>(`${base}${path}`, {
        headers,
        timeout: 15000,
        responseType: 'text',
        validateStatus: (status) => status === 200
      });
      return response.data;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
};

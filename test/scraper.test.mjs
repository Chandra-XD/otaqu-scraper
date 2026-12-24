import test from 'node:test';
import assert from 'node:assert/strict';
import { slugFromUrl, absoluteUrl } from '../dist/src/lib/slug.js';
import pagination from '../dist/src/lib/pagination.js';

test('slug dari URL relatif dan absolut', () => {
  assert.equal(slugFromUrl('/anime/naruto-sub-indo/', 'anime'), 'naruto-sub-indo');
  assert.equal(slugFromUrl('https://otakudesu.show/episode/naruto-episode-1-sub-indo/', 'episode'), 'naruto-episode-1-sub-indo');
  assert.equal(slugFromUrl('/genres/action/', 'genres'), 'action');
  assert.equal(slugFromUrl(undefined, 'anime'), undefined);
});

test('URL relatif jadi absolut ke domain utama', () => {
  assert.equal(absoluteUrl('/anime/naruto-sub-indo/'), 'https://otakudesu.show/anime/naruto-sub-indo/');
});

test('pagination halaman pertama dan terakhir', () => {
  const first = pagination('<div class="pagination"><div class="pagenavix"><span class="page-numbers current">1</span><a class="page-numbers">2</a><a class="page-numbers">6</a><a class="next page-numbers">Berikutnya</a></div></div>');
  assert.equal(first.last_visible_page, 6);
  assert.equal(first.has_next_page, true);
  const last = pagination('<div class="pagination"><div class="pagenavix"><a class="page-numbers">1</a><span class="page-numbers current">6</span></div></div>');
  assert.equal(last.last_visible_page, 6);
  assert.equal(last.has_next_page, false);
  assert.equal(last.previous_page, 5);
});

import { parsePositiveInt } from '../dist/src/lib/validate.js';

test('parsePositiveInt hanya terima bilangan bulat positif', () => {
  assert.equal(parsePositiveInt('1'), 1);
  assert.equal(parsePositiveInt('42'), 42);
  assert.equal(parsePositiveInt('0'), undefined);
  assert.equal(parsePositiveInt('-1'), undefined);
  assert.equal(parsePositiveInt('1abc'), undefined);
  assert.equal(parsePositiveInt('1.5'), undefined);
  assert.equal(parsePositiveInt(undefined), undefined);
});

import { parseBaseUrls } from '../dist/src/config.js';

test('parseBaseUrls buang URL tidak valid dan duplikat', () => {
  assert.deepEqual(
    parseBaseUrls('https://otakudesu.show/,bukan-url,https://otakudesu.show,ftp://x.test', ['https://cadangan.test']),
    ['https://otakudesu.show']
  );
  assert.deepEqual(parseBaseUrls('', ['https://cadangan.test']), ['https://cadangan.test']);
  assert.deepEqual(parseBaseUrls(undefined, ['https://cadangan.test']), ['https://cadangan.test']);
});

import { isRetryableStatus } from '../dist/src/http.js';

test('isRetryableStatus hanya untuk error sementara', () => {
  assert.equal(isRetryableStatus(undefined), true);
  assert.equal(isRetryableStatus(429), true);
  assert.equal(isRetryableStatus(503), true);
  assert.equal(isRetryableStatus(403), false);
  assert.equal(isRetryableStatus(404), false);
});

import { isValidSlug, cleanKeyword } from '../dist/src/lib/validate.js';

test('isValidSlug dan cleanKeyword', () => {
  assert.equal(isValidSlug('naruto-sub-indo'), true);
  assert.equal(isValidSlug('../etc'), false);
  assert.equal(isValidSlug('Naruto'), false);
  assert.equal(isValidSlug(''), false);
  assert.equal(cleanKeyword('  naruto   shippuden '), 'naruto shippuden');
  assert.equal(cleanKeyword('   '), undefined);
  assert.equal(cleanKeyword('x'.repeat(101)), undefined);
});

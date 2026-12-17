// Uji logika template Arena Event. Jalankan: node uji_arena.mjs
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { pilihConfig, statusAcara, sisaWaktu, urlAman, warnaAman, teksDiAtas, pixelAman, rapikanConfig, waktuDari }
  from './templates/arena-event/arena.js';

let lulus = 0;
const uji = (nama, fn) => { fn(); lulus++; console.log('✓', nama); };
const T = (iso) => Date.parse(iso);
const cfgDasar = { deadline_iso: '2027-02-15T23:59:00+07:00', expired_at: '2027-03-01T23:59:00+07:00', status: 'active' };

uji('pilihConfig: bawaan, contoh, dan nama berbahaya ditolak', () => {
  assert.equal(pilihConfig(''), 'config.json');
  assert.equal(pilihConfig('?config=turnamen'), 'contoh/turnamen.json');
  assert.equal(pilihConfig('?config=../rahasia'), 'config.json');
  assert.equal(pilihConfig('?config=https://jahat.id/x'), 'config.json');
});

uji('statusAcara: active → closed → archived sesuai waktu', () => {
  assert.equal(statusAcara(cfgDasar, T('2027-01-01T00:00:00+07:00')), 'active');
  assert.equal(statusAcara(cfgDasar, T('2027-02-16T00:00:00+07:00')), 'closed');
  assert.equal(statusAcara(cfgDasar, T('2027-03-02T00:00:00+07:00')), 'archived');
});

uji('statusAcara: status "archived" & ?preview menang', () => {
  const sekarang = T('2027-01-01T00:00:00+07:00');
  assert.equal(statusAcara({ ...cfgDasar, status: 'archived' }, sekarang), 'archived');
  assert.equal(statusAcara(cfgDasar, sekarang, '?preview=archived'), 'archived');
  assert.equal(statusAcara(cfgDasar, sekarang, '?preview=closed'), 'closed');
  // masa sewa habis tetap arsip walau preview=closed
  assert.equal(statusAcara(cfgDasar, T('2027-04-01T00:00:00+07:00'), '?preview=closed'), 'archived');
});

uji('statusAcara: tanggal kosong/rusak tidak membuat crash', () => {
  assert.equal(statusAcara({ deadline_iso: 'besok', expired_at: '' }, Date.now()), 'active');
  assert.equal(waktuDari('bukan tanggal'), null);
});

uji('sisaWaktu: pecahan benar & tidak negatif', () => {
  const s = sisaWaktu(1000 * (2 * 86400 + 3 * 3600 + 4 * 60 + 5), 0);
  assert.deepEqual(s, { hari: 2, jam: 3, menit: 4, detik: 5 });
  assert.deepEqual(sisaWaktu(0, 5000), { hari: 0, jam: 0, menit: 0, detik: 0 });
});

uji('urlAman: javascript: & data: diblok', () => {
  assert.equal(urlAman('javascript:alert(1)'), '#daftar');
  assert.equal(urlAman(' JaVaScRiPt:alert(1)'), '#daftar');
  assert.equal(urlAman('data:text/html,x'), '#daftar');
  assert.equal(urlAman('https://forms.gle/abc'), 'https://forms.gle/abc');
  assert.equal(urlAman('https://wa.me/628123?text=halo'), 'https://wa.me/628123?text=halo');
  assert.equal(urlAman('#daftar'), '#daftar');
});

uji('warnaAman & teksDiAtas: hex divalidasi, kontras otomatis', () => {
  assert.equal(warnaAman('#2563eb'), '#2563EB');
  assert.equal(warnaAman('#0f0'), '#00FF00');
  assert.equal(warnaAman('red; background:url(x)'), '#2563EB');
  assert.equal(teksDiAtas('#2563EB'), '#FFFFFF');
  assert.equal(teksDiAtas('#FFD21F'), '#0B0D12');
});

uji('pixelAman: hanya ID yang formatnya wajar', () => {
  assert.equal(pixelAman('123456789012345', 'meta'), '123456789012345');
  assert.equal(pixelAman("1');alert(1)//", 'meta'), '');
  assert.equal(pixelAman('C4ABCDEF12345678', 'tiktok'), 'C4ABCDEF12345678');
  assert.equal(pixelAman('', 'tiktok'), '');
});

uji('rapikanConfig: field hilang/rusak diberi nilai aman', () => {
  const c = rapikanConfig({ highlights: 'bukan array', timeline: [{ date: 1 }, { title: 'Final' }], faqs: [null, { q: 'Q?' }], show_powered_by: false });
  assert.deepEqual(c.highlights, []);
  assert.deepEqual(c.timeline, [{ date: '', title: 'Final' }]);
  assert.deepEqual(c.faqs, [{ q: 'Q?', a: '' }]);
  assert.equal(c.show_powered_by, false);
  assert.equal(rapikanConfig(null).event_title, 'Acara Tanpa Judul');
});

uji('semua config.json valid & lolos skema', () => {
  const berkas = ['templates/arena-event/config.json', ...readdirSync('templates/arena-event/contoh').map((f) => `templates/arena-event/contoh/${f}`)];
  for (const f of berkas) {
    const raw = JSON.parse(readFileSync(f, 'utf-8'));
    for (const k of ['brand_name', 'event_title', 'tagline', 'accent_color', 'deadline_iso', 'expired_at', 'status', 'cta_label', 'cta_url', 'show_powered_by', 'pixel_id', 'highlights', 'timeline', 'faqs'])
      assert.ok(k in raw, `${f}: field ${k} hilang`);
    assert.ok(waktuDari(raw.deadline_iso) < waktuDari(raw.expired_at), `${f}: deadline harus sebelum expired_at`);
    assert.equal(warnaAman(raw.accent_color, 'X'), raw.accent_color.toUpperCase(), `${f}: accent_color bukan hex`);
  }
});

console.log(`\n${lulus} uji lulus`);

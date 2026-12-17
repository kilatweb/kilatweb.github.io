// Arena Event: logika murni (tanpa DOM) supaya bisa diuji di Node.
// Semua isi halaman berasal dari config.json; file ini hanya menafsirkannya.

/** Nama file contoh yang boleh dimuat lewat ?config=nama (huruf kecil, angka, strip). */
const POLA_NAMA_CONFIG = /^[a-z0-9-]{1,40}$/;

/** Tentukan file config yang dimuat dari query string. */
export function pilihConfig(search) {
  const nama = new URLSearchParams(search).get('config');
  if (nama && POLA_NAMA_CONFIG.test(nama)) return `contoh/${nama}.json`;
  return 'config.json';
}

/** Ubah teks tanggal ISO menjadi milidetik; null bila kosong atau tidak valid. */
export function waktuDari(iso) {
  if (typeof iso !== 'string' || !iso.trim()) return null;
  const t = Date.parse(iso);
  return Number.isNaN(t) ? null : t;
}

/**
 * Status halaman:
 *  - "archived" : status di config "archived", sudah lewat expired_at, atau ?preview=archived
 *  - "closed"   : pendaftaran sudah lewat deadline_iso (atau ?preview=closed), masa sewa masih jalan
 *  - "active"   : selain itu
 */
export function statusAcara(cfg, sekarang, search = '') {
  const preview = new URLSearchParams(search).get('preview');
  if (preview === 'archived') return 'archived';
  if (cfg.status === 'archived') return 'archived';
  const habis = waktuDari(cfg.expired_at);
  if (habis !== null && sekarang >= habis) return 'archived';
  if (preview === 'closed') return 'closed';
  const tutup = waktuDari(cfg.deadline_iso);
  if (tutup !== null && sekarang >= tutup) return 'closed';
  return 'active';
}

/** Pecah selisih waktu menjadi hari/jam/menit/detik (tidak pernah negatif). */
export function sisaWaktu(targetMs, sekarang) {
  let s = Math.max(0, Math.floor((targetMs - sekarang) / 1000));
  const hari = Math.floor(s / 86400); s -= hari * 86400;
  const jam = Math.floor(s / 3600); s -= jam * 3600;
  const menit = Math.floor(s / 60);
  const detik = s - menit * 60;
  return { hari, jam, menit, detik };
}

/** Hanya izinkan tautan aman: http(s), mailto, tel, atau jangkar halaman (#...). */
export function urlAman(url) {
  if (typeof url !== 'string') return '#daftar';
  const u = url.trim();
  if (/^#[\w-]*$/.test(u)) return u;
  if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
  return '#daftar';
}

/** Warna aksen: hanya hex #RGB / #RRGGBB, selain itu pakai warna bawaan. */
export function warnaAman(hex, bawaan = '#2563EB') {
  if (typeof hex !== 'string') return bawaan;
  const h = hex.trim();
  if (/^#[0-9a-f]{6}$/i.test(h)) return h.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(h)) return ('#' + [...h.slice(1)].map((c) => c + c).join('')).toUpperCase();
  return bawaan;
}

/** Warna teks di atas aksen: hitam atau putih, mana yang kontrasnya lebih tinggi (WCAG). */
export function teksDiAtas(hex) {
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const n = parseInt(warnaAman(hex).slice(1), 16);
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  const kontrasPutih = 1.05 / (L + 0.05);
  const kontrasHitam = (L + 0.05) / 0.05;
  return kontrasPutih >= kontrasHitam ? '#FFFFFF' : '#0B0D12';
}

/** ID pixel hanya angka (Meta) atau huruf besar+angka (TikTok); selain itu diabaikan. */
export function pixelAman(id, jenis) {
  if (typeof id !== 'string') return '';
  const v = id.trim();
  if (jenis === 'meta') return /^\d{6,20}$/.test(v) ? v : '';
  return /^[A-Z0-9]{8,30}$/.test(v) ? v : '';
}

/** Rapikan config: daftar selalu array, teks selalu string. */
export function rapikanConfig(raw) {
  const cfg = raw && typeof raw === 'object' ? raw : {};
  const teks = (v, d = '') => (typeof v === 'string' ? v : d);
  const daftar = (v) => (Array.isArray(v) ? v : []);
  return {
    brand_name: teks(cfg.brand_name, 'KilatWeb'),
    event_title: teks(cfg.event_title, 'Acara Tanpa Judul'),
    tagline: teks(cfg.tagline),
    accent_color: warnaAman(cfg.accent_color),
    deadline_iso: teks(cfg.deadline_iso),
    expired_at: teks(cfg.expired_at),
    status: cfg.status === 'archived' ? 'archived' : 'active',
    cta_label: teks(cfg.cta_label, 'Daftar Sekarang'),
    cta_url: urlAman(cfg.cta_url),
    show_powered_by: cfg.show_powered_by !== false,
    pixel_id: pixelAman(cfg.pixel_id, 'meta'),
    tiktok_pixel_id: pixelAman(cfg.tiktok_pixel_id, 'tiktok'),
    highlights: daftar(cfg.highlights).filter((h) => typeof h === 'string'),
    timeline: daftar(cfg.timeline).filter((t) => t && typeof t.title === 'string')
      .map((t) => ({ date: teks(t.date), title: t.title })),
    faqs: daftar(cfg.faqs).filter((f) => f && typeof f.q === 'string')
      .map((f) => ({ q: f.q, a: teks(f.a) })),
    archive_message: teks(cfg.archive_message,
      'Terima kasih untuk semua peserta dan pendukung. Sampai jumpa di acara berikutnya.'),
  };
}

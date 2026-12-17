# Arena Event: Template Halaman Lomba & Acara

Satu halaman acara yang seluruh isinya diatur dari **satu file: `config.json`**. Tidak perlu menyentuh HTML.

## Isi paket
```
arena-event/
├── index.html     # halaman (cukup ganti baris og: untuk pratinjau link)
├── arena.js       # logika: countdown, mode arsip, validasi data
├── config.json    # DATA ACARAMU: ubah file ini saja
├── og-arena.png   # contoh gambar pratinjau link (ganti dengan milikmu)
└── contoh/        # contoh config lain (turnamen, webinar)
```

## 1. Ubah data acara (10–15 menit)
Buka `config.json` dengan editor teks apa saja (VS Code, Notepad, TextEdit mode teks biasa).

| Field | Isi | Contoh |
| --- | --- | --- |
| `brand_name` | Nama penyelenggara (pojok kiri atas & footer) | `"BEM Fakultas Teknik"` |
| `event_title` | Judul acara | `"Hackathon Nusantara 2027"` |
| `tagline` | Satu kalimat di bawah judul | `"Total hadiah Rp25 juta"` |
| `accent_color` | Warna utama, format hex | `"#2563EB"` |
| `deadline_iso` | Batas pendaftaran (countdown menuju ke sini) | `"2027-02-15T23:59:00+07:00"` |
| `expired_at` | Halaman berubah jadi arsip setelah tanggal ini | `"2027-03-01T23:59:00+07:00"` |
| `status` | `"active"` atau `"archived"` (paksa arsip) | `"active"` |
| `cta_label` | Teks tombol daftar | `"Daftar Sekarang"` |
| `cta_url` | Link tombol: Google Form, `https://wa.me/62...`, link pembayaran | `"https://forms.gle/..."` |
| `highlights` | Daftar hadiah/benefit | `["Hadiah Rp25 Juta", "..."]` |
| `timeline` | Daftar `{ "date", "title" }` | `[{ "date": "1–15 Feb 2027", "title": "Pendaftaran" }]` |
| `faqs` | Daftar `{ "q", "a" }` | `[{ "q": "Gratis?", "a": "Ya." }]` |
| `show_powered_by` | Tampilkan tautan "Powered by KilatWeb" di footer | `true` / `false` |
| `pixel_id` | (opsional) ID Meta Pixel, angka saja | `"123456789012345"` |
| `tiktok_pixel_id` | (opsional) ID TikTok Pixel | `"C4ABCDEF12345678"` |
| `archive_message` | (opsional) Pesan di layar arsip | `"Terima kasih..."` |

Tips:
- Tanggal wajib format ISO dengan zona waktu. WIB = `+07:00`, WITA = `+08:00`, WIT = `+09:00`.
- Teks tanggal di halaman ditampilkan dalam WIB.
- Tanda kutip dan koma wajib lengkap. Cek file di [jsonlint.com](https://jsonlint.com) bila halaman menampilkan "Halaman belum bisa dimuat".
- Link selain `http(s)://`, `mailto:`, `tel:`, atau `#...` otomatis diabaikan demi keamanan.

## 2. Coba di komputer
Template memuat `config.json` lewat jaringan, jadi **jangan dibuka dengan klik ganda** (`file://`). Jalankan server kecil dari folder ini:
```bash
python3 -m http.server 8000
```
Lalu buka `http://localhost:8000`.

Pratinjau cepat:
- `?preview=closed` : tampilan saat pendaftaran sudah ditutup
- `?preview=archived` : tampilan saat masa acara selesai
- `?config=turnamen` : memuat `contoh/turnamen.json`

## 3. Tayangkan gratis
**GitHub Pages:** buat repo publik → unggah isi folder ini → Settings → Pages → Branch `main` / `(root)` → Save. Live di `https://<akun>.github.io/<repo>/` dalam ±1 menit.

**Vercel:** vercel.com → Add New Project → impor repo tadi → Framework Preset `Other` → Deploy.

**Netlify Drop:** seret folder ini ke [app.netlify.com/drop](https://app.netlify.com/drop).

Setiap kali `config.json` diubah dan diunggah ulang, halaman ikut berubah.

## Gambar pratinjau link
Saat link acara dibagikan ke WhatsApp, LinkedIn, atau Instagram, aplikasi itu membaca baris `og:` di bagian atas `index.html`, **bukan** `config.json`. Jadi sebelum menyebar link:

1. Siapkan gambar 1200×630 piksel (poster acara yang dipotong melebar juga bisa), simpan di folder ini, misalnya `og-acara.png`.
2. Buka `index.html`, cari baris `og:title`, `og:description`, dan `og:image`, lalu ganti isinya dengan judul acara, satu kalimat ajakan, dan **alamat lengkap** gambarnya, misalnya `https://<akun>.github.io/<repo>/og-acara.png`.
3. Setelah tayang, cek di [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/). WhatsApp kadang masih memakai pratinjau lama untuk chat yang sudah pernah memuat link itu.

## Lisensi
Boleh dipakai untuk acara sendiri maupun acara klien (komersial). Tidak boleh dijual ulang atau dibagikan ulang sebagai template.

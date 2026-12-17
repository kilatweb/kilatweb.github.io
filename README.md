# KilatWeb

Web lomba & acara siap tayang dalam 24 jam. Sewa per acara, tanpa langganan tahunan.

**Live:** https://kilatweb.github.io/

## Isi repo
- `index.html` + `styles.css` : etalase KilatWeb (galeri demo, alur pemesanan, harga).
- `templates/arena-event/` : template halaman acara yang seluruh isinya dibaca dari `config.json`
  (countdown real-time, status pendaftaran ditutup, mode arsip otomatis setelah masa sewa habis,
  Meta/TikTok Pixel opsional). Panduan lengkap: [templates/arena-event/README.md](templates/arena-event/README.md).

## Demo
- Hackathon: `templates/arena-event/`
- Turnamen esports: `templates/arena-event/?config=turnamen`
- Webinar: `templates/arena-event/?config=webinar`
- Tampilan arsip: `templates/arena-event/?preview=archived`
- Pendaftaran ditutup: `templates/arena-event/?preview=closed`

## Jalankan & uji
```bash
python3 -m http.server 8000   # buka http://localhost:8000
node uji_arena.mjs            # 10 uji logika template
```

Situs statis tanpa build: HTML, CSS, dan JavaScript modul biasa.
Dibangun bersama AI coding assistant.

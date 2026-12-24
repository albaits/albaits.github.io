# albaits — Personal Portfolio of Irsyad Alba'its Maulazzaki

Static portfolio website for **Irsyad Alba'its Maulazzaki**, Materials & Metallurgical Engineering (DTMM) student at ITS Surabaya. Built with pure HTML5, CSS3 and vanilla JavaScript: no framework, no build step. It runs as-is on GitHub Pages.

```text
irsyad-portfolio/
├── index.html          Home: hero, works, certificates & education, experience, skills, projects & activity heatmap, contact
├── about.html          About, quotes, technical skillset, tools, photography, activity gallery (lightbox)
├── awards.html         Achievements with the ORIGINAL certificate scans
├── resume.html         ATS resume + creative resume, download & print buttons
├── css/style.css       All styling (dark theme variables at the top, light theme in section 22)
├── js/main.js          All interactivity + editable data (SITE, WORKS, CERTS, HEATMAP)
├── assets/images/      Photos (photo-*.jpg), certificate scans (cert-*.jpg) and reference artwork (.svg)
├── assets/fonts/       Comic Relief (SIL OFL), self-hosted for the playful creative resume
├── assets/docs/        ATS-CV-Irsyad.pdf, Creative-CV-Irsyad.pdf, certificates/ (original PDFs)
└── .nojekyll           Tells GitHub Pages to serve files as-is
```

---

## 🇮🇩 Panduan (Bahasa Indonesia)

### 1. Melihat website di komputer
Buka `index.html` dengan dua kali klik. Semua link memakai path relatif (`./`), jadi bisa langsung jalan tanpa server.

### 2. Foto
| File | Dipakai di |
|---|---|
| `photo-hero.jpg`, `photo-cap.jpg`, `photo-camera.jpg` | Tiga foto di hero Home: satu besar dan dua kecil di sudut. Klik untuk merotasi. Urutan awalnya diatur lewat kelas `pos-0` (besar), `pos-1`, dan `pos-2` di `index.html`. `photo-camera.jpg` juga dipakai untuk foto bulat di About |
| `photo-profile.jpg` | Avatar profil (kartu GitHub) di Home |
| `photo-avatar.jpg` | Foto polaroid di Creative Resume |
| `photos/*.jpg` | Section **Photography** (About → Through My Lens) |
| `gallery-*.jpg` | Section **Documentation of My Activities** (About) |

- Untuk mengganti foto profil, timpa file dengan **nama yang sama** (rasio 1:1, minimal 800×800 px).
- Untuk menambah foto di Photography atau Documentation, salin satu blok `<button class="gallery-item …">` di `about.html`, lalu ganti `src`, `data-title`, dan `data-caption`. Kategori galeri diatur lewat `data-category` (`competitions` atau `teaching`). Rasio terbaik 3:4 (potret).
- `work-biochar.svg`, `work-wysii.svg`, dan `work-logistics.svg` adalah ilustrasi karya berukuran 16:10 (1600×1000 px). Untuk menggantinya dengan foto, simpan misalnya `work-biochar.jpg`, lalu jalankan Replace in Files (Ctrl+Shift+H) untuk `work-biochar.svg` → `work-biochar.jpg`.
- `cert-placeholder.svg` adalah bingkai sementara untuk sertifikat Petroleague.
- `cert-parallel-class.jpg` (Kelas Paralel Terbaik ke-2) sengaja diedit untuk menyembunyikan **tempat & tanggal lahir** demi privasi. File PDF aslinya tidak diunggah ke website.

### 3. Menambahkan sertifikat Petroleague (SPE SC ITS Petroleum 2026)
1. Simpan scan aslinya sebagai `assets/images/cert-petroleague.jpg`. Kalau ada PDF-nya, simpan di `assets/docs/certificates/`.
2. Di `awards.html`, ganti `cert-placeholder.svg` → `cert-petroleague.jpg`.
3. Di `js/main.js`, bagian `CERTS.petroleague`:
   - ubah `image` ke `./assets/images/cert-petroleague.jpg`;
   - isi `original` dengan path PDF/JPG-nya;
   - hapus baris `pending: true`.

### 4. Hal yang bisa kamu lengkapi
Di website tidak ada lagi label EDIT yang terlihat. Bagian berikut bisa kamu isi kapan saja:
- **Peran kamu** di tiap karya: `js/main.js` → `WORKS` → `role`. Kalau dikosongkan, barisnya otomatis disembunyikan.
- **Angka hasil Petroleague** (biaya, lead time, dan sebagainya): `js/main.js` → `WORKS.logistics.sections`.
- **Angka 128 "Analyses & Commits"** di `index.html`.
- **Tahun SMP (2019–2022) dan SD (2013–2019)** di kartu Pendidikan & Creative Resume: disimpulkan dari tahun masuk SMA, cek lagi.
- **Data heatmap** (`HEATMAP.weeks` di `js/main.js`): 52 baris, tiap baris 7 angka 0–4 (Minggu→Sabtu).

### 5. LinkedIn
Semua tombol **Blogs ↗**, ikon, dan teks LinkedIn mengarah ke `https://www.linkedin.com/in/irsyad-albaits-910986408`. Kalau URL-nya berubah, jalankan **Replace in Files** untuk `irsyad-albaits-910986408` → slug barumu.

### 6. Mengganti CV PDF
Timpa file di `assets/docs/` dengan **nama yang sama**:
- `ATS-CV-Irsyad.pdf` (saat ini: versi rapi satu halaman, isinya sama dengan ATS Resume di `resume.html`, urut dari yang terbaru)
- `Creative-CV-Irsyad.pdf` (saat ini: hasil render dari Creative Resume versi santai di `resume.html`)

Tombol **Print / Save as PDF** di halaman Resume mencetak kedua resume dengan rapi.

### 7. Publikasi ke GitHub Pages
1. Login ke GitHub (`albaits`), lalu buat repository baru:
   - nama **`albaits.github.io`** → alamatnya `https://albaits.github.io/`;
   - nama lain (misalnya `portfolio`) → alamatnya `https://albaits.github.io/portfolio/`.
2. Klik **Add file → Upload files**, lalu seret **isi** folder `irsyad-portfolio/` (bukan foldernya). Pastikan `.nojekyll` ikut terunggah. Klik **Commit changes**.
3. Buka **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pilih `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit, lalu buka alamatnya.

### Tema terang / gelap
Tombol matahari/bulan di menu atas mengganti tema. Pilihan pengunjung diingat di browser masing-masing. Warna tema gelap ada di blok `:root` paling atas `css/style.css`; warna tema terang (abu-abu) ada di bagian `22. Theme toggle + light theme`, di blok `html[data-theme="light"]`.

### Catatan
- Font Google (Space Grotesk, Inter, JetBrains Mono) butuh internet. Kalau gagal dimuat, website otomatis memakai font sistem dan tidak error.
- Formulir kontak tidak butuh server. Tombol **Send** membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
- Animasi otomatis dikurangi kalau pengunjung mengaktifkan *reduce motion*.

---

## 🇬🇧 Guide (English)

1. **Preview**: double-click `index.html`. All paths are relative.
2. **Photos**: profile photos are `photo-*.jpg` (overwrite them, keeping the names, at 1:1). Photography shots live in `assets/images/photos/` and activity photos are `gallery-*.jpg`. To add one, copy a `<button class="gallery-item …">` block in `about.html`.
3. **Petroleague certificate**: add `assets/images/cert-petroleague.jpg`, switch `cert-placeholder.svg` to it in `awards.html`, then in `js/main.js → CERTS.petroleague` update `image` and `original` and delete `pending: true`.
4. **Optional details**: no EDIT labels are shown on the site. You can add your role per work (`WORKS[*].role` in `js/main.js`, hidden when empty), Petroleague numbers, the 128 stat and real heatmap data.
5. **LinkedIn**: all links point to `linkedin.com/in/irsyad-albaits-910986408`.
6. **CV PDFs**: overwrite `assets/docs/ATS-CV-Irsyad.pdf` and `assets/docs/Creative-CV-Irsyad.pdf`, keeping the same names.
7. **GitHub Pages**: create `albaits.github.io` (or any repo), upload the folder **contents** including `.nojekyll`, then go to **Settings → Pages → Deploy from a branch → main / root**.

Facts come from the CV PDF, the original certificates, the I2ASPO research paper (fish-bone biochar) and the WYSII team abstract. The heatmap data and the 128 stat are illustrative (step 4). Replace them with your own.

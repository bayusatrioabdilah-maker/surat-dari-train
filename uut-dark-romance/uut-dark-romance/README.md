# NOCTURNE — For Uut

Website surat romantis bertema dark romance untuk dibuka nyaman dari desktop maupun HP. Dibuat dengan HTML, CSS, dan JavaScript biasa; tidak membutuhkan VPS, Node.js, database, ataupun framework.

## Isi project

- `index.html` — struktur halaman dan seluruh teks.
- `css/style.css` — warna, layout responsif, dan animasi.
- `js/script.js` — animasi saat scroll, galeri lightbox, dan pesan penutup.
- `assets/images/` — tiga foto Uut dan dua ilustrasi karakter yang diberikan untuk project ini.

## Deploy gratis dengan GitHub + Cloudflare Pages

1. Download dan ekstrak folder project ini.
2. Login ke GitHub, lalu buat repository baru bernama `surat-untuk-uut`.
3. Pilih **Private** agar source code tidak terlihat publik. Website yang sudah dipublikasikan tetap dapat dibuka oleh siapa pun yang memiliki URL.
4. Setelah repository dibuat, pilih **Add file → Upload files**.
5. Buka folder hasil ekstrak. Upload **isi foldernya** (file `index.html`, `README.md`, serta folder `assets`, `css`, dan `js`) sehingga `index.html` berada langsung di root repository, bukan di dalam folder bersarang.
6. Klik **Commit changes**.
7. Login ke Cloudflare: https://dash.cloudflare.com/
8. Buka **Workers & Pages** → **Create application** → pilih alur **Pages** → **Import an existing Git repository**.
9. Hubungkan akun GitHub saat diminta, lalu pilih repository `surat-untuk-uut`.
10. Atur deployment:
    - Project name: `surat-untuk-uut` (atau nama lain yang masih tersedia)
    - Production branch: `main`
    - Framework preset: `None`
    - Build command: kosongkan
    - Build output directory: `.`
11. Klik **Save and Deploy**. Setelah deployment berhasil, Cloudflare memberikan URL seperti `https://surat-untuk-uut.pages.dev`.
12. Buka URL itu dari HP untuk menguji tampilannya. Kirim URL tersebut kepada Uut.

Cloudflare Pages terhubung ke repository GitHub dan akan deploy ulang otomatis setiap kali kamu melakukan commit/push ke branch production.

## Cara mengubah isi website

- Ubah kalimat di `index.html`.
- Ubah warna, ukuran, jarak, dan tampilan di `css/style.css`. Warna utama ada di bagian `:root`.
- Ganti foto dengan file baru di `assets/images/`, lalu sesuaikan nama file pada `index.html`.
- Setelah perubahan, upload/commit perubahan ke GitHub. Cloudflare Pages akan deploy ulang otomatis.

## Catatan privasi

- Website statis ini tidak memakai database dan tidak mengirimkan isi interaksi ke server.
- URL Pages dapat dibuka siapa pun yang mengetahuinya. Repository Private hanya menyembunyikan source code, bukan mengunci website yang sudah online.
- Tag `noindex` dipasang sebagai permintaan agar mesin pencari tidak mengindeks halaman, tetapi ini **bukan** password atau kontrol akses.
- Pastikan Uut nyaman jika foto-fotonya ditampilkan pada website yang bisa diakses melalui URL.
- Google Fonts dipakai untuk tipografi dan gratis. Jika font eksternal tidak dapat dimuat, website tetap memakai font cadangan.

## Biaya

Untuk project statis seperti ini, Cloudflare Pages Free dan GitHub Free sudah cukup; tidak ada VPS, build framework, backend, atau database berbayar yang diperlukan. Domain sendiri bersifat opsional karena URL `*.pages.dev` disediakan gratis.

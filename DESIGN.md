# Design Document
## DEVA ARDITIA SUWITKA — Portfolio Website

### 1. Arah Visual
Mempertahankan identitas visual website yang sudah ada: antarmuka gelap bernuansa kosmik dan teknologi, dengan aksen cyan dan ungu. Penyempurnaan dilakukan secara bertahap tanpa mengganti karakter desain menjadi template generik.

### 2. Warna
Warna dasar yang sudah digunakan pada website:
- Background utama: `#080b16`
- Aksen: mengikuti variabel warna cyan dan ungu yang telah tersedia di CSS.
- Panel dan permukaan: mengikuti warna gelap/transparan dari stylesheet yang sudah ada.

Nilai warna yang sudah digunakan dalam proyek menjadi acuan utama agar konsistensi visual tetap terjaga.

### 3. Tipografi
Mengikuti tipografi yang sudah didefinisikan pada website. Tidak mengganti font global secara otomatis agar identitas dan ukuran teks yang telah disusun tetap terjaga.

### 4. Tata Letak
- Header dan navigasi utama.
- Hero section sebagai pengenalan.
- Bagian tentang, keahlian, proyek, portofolio, dan kontak.
- Elemen dekoratif dan widget asisten yang sudah tersedia.
- Tata letak menyesuaikan lebar layar desktop dan ponsel.

### 5. Komponen dan Interaksi
- Navigasi: mempertahankan tautan dan perilaku navigasi yang sudah ada.
- Tombol: transisi singkat saat hover, focus, dan ditekan.
- Kartu: umpan balik hover yang halus tanpa mengubah susunan konten.
- Progress bar: indikator posisi gulir di tepi atas halaman.
- Floating pill: tombol ringkas untuk kembali ke atas.
- Skeleton shimmer: efek sementara pada gambar ketika sedang dimuat.
- Micro-animation: gerakan kecil yang tidak mengganggu pembacaan.

### 6. Motion dan Aksesibilitas
- Gerakan dibuat singkat dan tidak berlebihan.
- Konten tetap terlihat meskipun animasi tidak dijalankan.
- Fokus keyboard harus tetap terlihat.
- Animasi dikurangi ketika pengguna mengaktifkan `prefers-reduced-motion`.

### 7. Aset
Menggunakan aset lokal yang sudah tersedia di proyek, termasuk foto profil, gambar proyek, ilustrasi, audio, dan ikon. Aset tidak dihapus atau dipindahkan dalam proses penyempurnaan.

### 8. Prinsip Implementasi
- HTML untuk struktur.
- CSS untuk tampilan dan animasi.
- JavaScript untuk interaksi.
- Tidak menambahkan framework atau library frontend.
- Perubahan dilakukan hanya pada salinan proyek.

Product Requirement Document (PRD): Web-Based Excel/CSV Data Importer
1. Ringkasan Proyek (Project Summary)
Nama Proyek: Data Import Automation Web App
Deskripsi: Sebuah platform berbasis web yang memungkinkan pengguna untuk mengunggah file spreadsheet (Excel atau CSV) dan secara otomatis memasukkan (import) data tersebut ke dalam database sistem secara aman, cepat, dan tervalidasi.
Tujuan Utama: Memangkas waktu input data manual, meminimalkan human error, dan menyediakan sistem validasi data yang andal sebelum masuk ke database utama.
2. Pengguna & Peran (User Personas)
Admin / Data Operator: Pengguna yang bertanggung jawab mengunggah file Excel/CSV secara berkala dan memantau status upload.
Sistem / Developer: Sistem yang membutuhkan struktur data yang bersih dan log validasi yang jelas untuk pemeliharaan data.
3. Fitur Utama & Kebutuhan Fungsional (Functional Requirements)
3.1. Halaman Autentikasi (Opsional tetapi Direkomendasikan)
Sistem harus memiliki fitur Login untuk memastikan hanya operator berwenang yang bisa memasukkan data ke database.
3.2. Modul Pengunggahan File (Upload Module)
Area Dropzone: Pengguna dapat melakukan drag-and-drop file atau memilih file lewat file explorer.
Batasan Format: Sistem hanya menerima ekstensi file .csv, .xls, dan .xlsx.
Batasan Ukuran: Maksimal ukuran file (misal: 10MB) untuk mencegah server overload.
3.3. Pemetaan Kolom (Data Mapping Page)
Sistem harus menampilkan baris pertama dari file sebagai judul kolom (header).
Sistem menyediakan fitur pencocokan (mapping) jika nama kolom di Excel berbeda dengan nama kolom di database (misal: Kolom "No. Handphone" di Excel dipetakan ke kolom phone_number di database).
3.4. Validasi Data (Data Validation)
Sebelum data benar-benar masuk ke database, sistem harus mengecek:
Tipe Data: Apakah data teks masuk ke kolom teks, angka ke kolom angka, dst.
Data Wajib (Required): Memastikan kolom penting tidak kosong (null).
Duplikasi (Duplicate Check): Mengecek apakah data dengan ID/Email yang sama sudah ada di database.
3.5. Pratinjau & Laporan Error (Preview & Error Handling)
Sistem menampilkan pratinjau data (misal: 5-10 baris pertama) sebelum pengguna menekan tombol "Proses Import".
Jika ada kesalahan data (misal: format email salah di baris ke-12), sistem harus menampilkan pesan error yang spesifik: "Baris 12: Format email tidak valid", dan memberikan pilihan untuk Lewati baris error atau Batalkan semua proses.
3.6. Dasbor Riwayat (Import History & Logs)
Menampilkan tabel riwayat file yang pernah diunggah.
Kolom tabel: Nama File, Tanggal Upload, Jumlah Baris Sukses, Jumlah Baris Gagal, Status (Success/Failed/Partial Success).
4. Alur Kerja Pengguna (User Workflow)



[Login] ➔ [Pilih/Upload File] ➔ [Petakan Kolom] ➔ [Validasi Sistem] 
                                                        │
                      ┌─────────────────────────────────┴────────────────────────┐
                      ▼ (Jika data valid)                                        ▼ (Jika ada error)
               [Tampilkan Preview]                                       [Tampilkan Laporan Error]
                      │                                                          │
                      ▼                                                          ▼
             [Klik "Proses Import"]                                      [Perbaiki / Lewati Baris]
                      │
                      ▼
            [Data Masuk Database] ➔ [Lihat Halaman Riwayat]


5. Kebutuhan Non-Fungsional (Non-Functional Requirements)
Performa: Proses import untuk 5.000 baris data harus selesai dalam waktu kurang dari 10 detik (disarankan menggunakan sistem background processing atau chunking jika data sangat besar).
Keamanan (Security): File yang diunggah harus langsung dihapus dari penyimpanan sementara server setelah proses import selesai demi keamanan data.
Responsif: Tampilan web harus nyaman digunakan minimal di perangkat desktop/laptop (karena pengolahan Excel jarang dilakukan di HP).
6. Rencana Arsitektur Teknologi (Terkonfirmasi)
Frontend: React.js (Vite) atau Next.js
Backend: Node.js (Express)
Library Pembaca Excel:
SheetJS (xlsx)
Database: MongoDB


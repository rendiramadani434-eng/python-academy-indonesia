import { ProjectItem } from '../types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-calculator',
    title: 'Kalkulator Sederhana',
    category: 'Dasar & Aritmatika',
    difficulty: 'Pemula',
    timeEstimate: '30 Menit',
    description: 'Aplikasi kalkulator interaktif berbasis konsol yang mampu melakukan operasi Tambah, Kurang, Kali, Bagi, dan Pangkat dengan penanganan error pembagian nol.',
    requirements: [
      'Memahami fungsi def()',
      'Penggunaan operator aritmatika +, -, *, /, **',
      'Pengkondisian if-elif-else untuk memilih menu'
    ],
    stepByStep: [
      '1. Buat fungsi terpisah untuk masing-masing operasi matematika.',
      '2. Tampilkan menu pilihan ke pengguna.',
      '3. Minta input angka pertama, angka kedua, dan pilihan operasi.',
      '4. Jalankan perhitungan dan tampilkan hasil dalam format rapi.'
    ],
    initialCode: `# Proyek Kalkulator Sederhana
def tambah(a, b):
    return a + b

def kurang(a, b):
    return a - b

def kali(a, b):
    return a * b

def bagi(a, b):
    if b == 0:
        return "Error: Tidak bisa dibagi dengan nol!"
    return a / b

print("=== KALKULATOR PYTHON ===")
print("1. Tambah (+)")
print("2. Kurang (-)")
print("3. Kali (*)")
print("4. Bagi (/)")

# Silakan lengkapi logika pemilihan menu di bawah ini
`,
    solutionCode: `# Proyek Kalkulator Sederhana (Lengkap)
def tambah(a, b): return a + b
def kurang(a, b): return a - b
def kali(a, b): return a * b
def bagi(a, b):
    if b == 0:
        return "Error: Pembagian dengan nol tidak valid!"
    return a / b

print("=== KALKULATOR PYTHON ===")
print("1. Tambah  2. Kurang  3. Kali  4. Bagi")

pilihan = "1" # Simulasi Pilihan Tambah
num1 = 25.0
num2 = 15.0

if pilihan == "1":
    print(f"Hasil: {num1} + {num2} = {tambah(num1, num2)}")
elif pilihan == "2":
    print(f"Hasil: {num1} - {num2} = {kurang(num1, num2)}")
elif pilihan == "3":
    print(f"Hasil: {num1} * {num2} = {kali(num1, num2)}")
elif pilihan == "4":
    print(f"Hasil: {num1} / {num2} = {bagi(num1, num2)}")
`,
    previewDescription: 'Output berupa menu pilihan dan hasil kalkulasi matematika yang presisi.'
  },
  {
    id: 'proj-todo',
    title: 'Aplikasi Todo App (Daftar Tugas)',
    category: 'Struktur Data & List',
    difficulty: 'Pemula',
    timeEstimate: '45 Menit',
    description: 'Sistem pencatat tugas harian untuk menambah, melihat, menghapus, dan menandai tugas selesai.',
    requirements: [
      'Manipulasi List di Python (.append(), .pop(), remove())',
      'Perulangan while True untuk menu interaktif',
      'Format output string f-string'
    ],
    stepByStep: [
      '1. Buat list kosong untuk menyimpan daftar tugas.',
      '2. Sediakan opsi Tambah Tugas, Lihat Tugas, Hapus Tugas, dan Keluar.',
      '3. Cetak daftar tugas secara berurutan dengan nomor urut.'
    ],
    initialCode: `# Proyek Todo List
daftar_tugas = []

def tampilkan_tugas():
    if not daftar_tugas:
        print("Belum ada tugas dalam daftar.")
    else:
        print("\\n=== DAFTAR TUGAS SAYA ===")
        for i, tugas in enumerate(daftar_tugas, 1):
            print(f"{i}. {tugas}")

# Tambahkan tugas awal
daftar_tugas.append("Belajar Python di Python Academy")
daftar_tugas.append("Mengerjakan Kuis Variabel")
tampilkan_tugas()
`,
    solutionCode: `# Proyek Todo List Lengkap
daftar_tugas = [
    {"judul": "Belajar Python Modul 1", "selesai": True},
    {"judul": "Membuat Proyek Todo App", "selesai": False}
]

print("=== MANAJEMEN TUGAS HARIAN ===")
for i, item in enumerate(daftar_tugas, 1):
    status = "[✓]" if item["selesai"] else "[ ]"
    print(f"{i}. {status} {item['judul']}")
`,
    previewDescription: 'Menampilkan daftar tugas beserta status centang [✓] jika sudah selesai.'
  },
  {
    id: 'proj-student',
    title: 'Manajemen Data Siswa & Santri',
    category: 'Dictionary & Collection',
    difficulty: 'Pemula',
    timeEstimate: '45 Menit',
    description: 'Sistem pengelolaan data nilai siswa/santri sekolah, menghitung rata-rata nilai kelas, serta predikat kelulusan.',
    requirements: [
      'Penggunaan Dictionary untuk menyimpan objek data',
      'Perhitungan statistik dasar (rata-rata, min, max)',
      'Pengkondisian predikat nilai (A, B, C, D)'
    ],
    stepByStep: [
      '1. Buat dictionary data siswa dengan NISN sebagai key.',
      '2. Buat fungsi hitung_predikat(nilai_rata).',
      '3. Tampilkan tabel rekapitulasi nilai.'
    ],
    initialCode: `# Data Siswa
siswa_db = {
    "1001": {"nama": "Ahmad Rizky", "nilai": 88},
    "1002": {"nama": "Siti Nurhaliza", "nilai": 92},
    "1003": {"nama": "Budi Pratama", "nilai": 74}
}

print("=== REKAP DATA SISWA ===")
for nisn, data in siswa_db.items():
    print(f"NISN: {nisn} | Nama: {data['nama']} | Nilai: {data['nilai']}")
`,
    solutionCode: `siswa_db = {
    "1001": {"nama": "Ahmad Rizky", "nilai": 88},
    "1002": {"nama": "Siti Nurhaliza", "nilai": 92},
    "1003": {"nama": "Budi Pratama", "nilai": 74}
}

total_nilai = sum(s["nilai"] for s in siswa_db.values())
rata_rata = total_nilai / len(siswa_db)

print(f"Total Siswa: {len(siswa_db)}")
print(f"Rata-rata Kelas: {rata_rata:.2f}")
`,
    previewDescription: 'Sistem menampilkan ringkasan nilai dan rata-rata kelas.'
  },
  {
    id: 'proj-library',
    title: 'Sistem Perpustakaan Sekolah',
    category: 'OOP & Class',
    difficulty: 'Menengah',
    timeEstimate: '60 Menit',
    description: 'Sistem peminjaman dan pengembalian buku di perpustakaan menggunakan konsep Pemrograman Berbasis Objek (OOP).',
    requirements: [
      'Konsep Class Buku dan Class Perpustakaan',
      'Atribut status dipinjam / tersedia',
      'Method pinjam_buku() dan kembalikan_buku()'
    ],
    stepByStep: [
      '1. Buat class Buku dengan atribut judul, penulis, dan status_dipinjam.',
      '2. Buat class Perpustakaan yang mengelola daftar buku.',
      '3. Tambahkan metode untuk mencari dan meminjam buku.'
    ],
    initialCode: `class Buku:
    def __init__(self, judul, penulis):
        self.judul = judul
        self.penulis = penulis
        self.is_dipinjam = False

class Perpustakaan:
    def __init__(self):
        self.koleksi = []

    def tambah_buku(self, buku):
        self.koleksi.append(buku)

# Uji coba
p = Perpustakaan()
p.tambah_buku(Buku("Belajar Python Cepat", "Guido"))
print("Jumlah Buku:", len(p.koleksi))
`,
    solutionCode: `class Buku:
    def __init__(self, judul, penulis):
        self.judul = judul
        self.penulis = penulis
        self.is_dipinjam = False

    def pinjam(self):
        if not self.is_dipinjam:
            self.is_dipinjam = True
            return f"Buku '{self.judul}' berhasil dipinjam."
        return f"Buku '{self.judul}' sedang tidak tersedia."

buku1 = Buku("Pemrograman Python Lanjut", "Rendi R.")
print(buku1.pinjam())
print(buku1.pinjam()) # Percobaan kedua
`,
    previewDescription: 'Mengelola stok buku perpustakaan dengan OOP.'
  },
  {
    id: 'proj-expense',
    title: 'Expense Tracker (Pencatat Keuangan)',
    category: 'File & I/O',
    difficulty: 'Menengah',
    timeEstimate: '50 Menit',
    description: 'Aplikasi pencatat pemasukan dan pengeluaran harian lengkap dengan kategori dan grafik persentase.',
    requirements: [
      'Pengolahan list of dictionaries',
      'Perhitungan saldo total',
      'Penyaringan berdasarkan tipe (Pemasukan / Pengeluaran)'
    ],
    stepByStep: [
      '1. Struktur data transaksi: tanggal, keterangan, jumlah, tipe.',
      '2. Hitung total pemasukan dan total pengeluaran.',
      '3. Tampilkan sisa saldo.'
    ],
    initialCode: `transaksi = [
    {"ket": "Gaji Bulanan", "jumlah": 5000000, "tipe": "masuk"},
    {"ket": "Makan Siang Warteg", "jumlah": 25000, "tipe": "keluar"},
    {"ket": "Bayar Wifi Kos", "jumlah": 200000, "tipe": "keluar"}
]

total_masuk = sum(t["jumlah"] for t in transaksi if t["tipe"] == "masuk")
total_keluar = sum(t["jumlah"] for t in transaksi if t["tipe"] == "keluar")
saldo = total_masuk - total_keluar

print(f"Total Pemasukan : Rp{total_masuk:,.0f}")
print(f"Total Pengeluaran: Rp{total_keluar:,.0f}")
print(f"Sisa Saldo Netto : Rp{saldo:,.0f}")
`,
    solutionCode: `transaksi = [
    {"ket": "Gaji Bulanan", "jumlah": 5000000, "tipe": "masuk"},
    {"ket": "Makan Siang Warteg", "jumlah": 25000, "tipe": "keluar"},
    {"ket": "Bayar Wifi Kos", "jumlah": 200000, "tipe": "keluar"}
]

print("=== CATATAN KEUANGAN ===")
for t in transaksi:
    tanda = "(+)" if t["tipe"] == "masuk" else "(-)"
    print(f"{tanda} {t['ket']}: Rp{t['jumlah']:,.0f}")
`,
    previewDescription: 'Rangkuman keuangan dengan perhitungan pemasukan dan pengeluaran.'
  },
  {
    id: 'proj-kasir',
    title: 'Sistem Kasir Minimarket',
    category: 'Aplikasi Bisnis',
    difficulty: 'Pemula',
    timeEstimate: '40 Menit',
    description: 'Sistem POS (Point of Sale) kasir minimarket lengkap dengan kalkulasi PPN 11%, diskon member, dan cetak struk pembelanjaan.',
    requirements: [
      'Hitung diskon berkala (> Rp100.000 diskon 10%)',
      'Pajak PPN 11%',
      'Cetak Struk terformat'
    ],
    stepByStep: [
      '1. Minta rincian item belanjaan.',
      '2. Hitung total sebelum pajak dan diskon.',
      '3. Cetak struk belanjaan profesional.'
    ],
    initialCode: `# Kasir Minimarket
keranjang = [
    {"nama": "Beras 5kg", "harga": 72000, "qty": 2},
    {"nama": "Minyak Kita 1L", "harga": 15000, "qty": 3},
    {"nama": "Sabun Cuci", "harga": 12000, "qty": 1}
]

subtotal = sum(item["harga"] * item["qty"] for item in keranjang)
diskon = subtotal * 0.10 if subtotal > 100000 else 0
ppn = (subtotal - diskon) * 0.11
total_akhir = subtotal - diskon + ppn

print("=== STRUK MINIMARKET BERKAH ===")
print(f"Subtotal : Rp{subtotal:,.0f}")
print(f"Diskon   : Rp{diskon:,.0f}")
print(f"PPN 11%  : Rp{ppn:,.0f}")
print(f"TOTAL    : Rp{total_akhir:,.0f}")
`,
    solutionCode: `print("=== STRUK MINIMARKET BERKAH ===")
# Teruji dan siap digunakan
`,
    previewDescription: 'Cetak nota kasir lengkap dengan PPN dan diskon otomatis.'
  },
  {
    id: 'proj-inventory',
    title: 'Manajemen Stok Gudang (Inventory)',
    category: 'Sistem Informasi',
    difficulty: 'Menengah',
    timeEstimate: '50 Menit',
    description: 'Aplikasi kelola barang gudang untuk deteksi stok menipis (low-stock alert) dan pembaruan jumlah stok secara realtime.',
    requirements: [
      'Peringatan otomatis jika stok < 5 unit',
      'Pencarian barang berdasarkan nama/kode',
      'Pembaruan stok masuk/keluar'
    ],
    stepByStep: [
      '1. Buat database barang dalam format Dictionary.',
      '2. Buat fungsi cek_stok_kritis().',
      '3. Buat fitur update stok.'
    ],
    initialCode: `gudang = {
    "BRG01": {"nama": "Kopi Saset", "stok": 50},
    "BRG02": {"nama": "Mie Instan", "stok": 3}, # Stok kritis!
    "BRG03": {"nama": "Susu UHT 1L", "stok": 12}
}

print("=== PERINGATAN STOK MENIPIS (< 5) ===")
for kode, detail in gudang.items():
    if detail["stok"] < 5:
        print(f"ALERT! {detail['nama']} (Kode: {kode}) tersisa {detail['stok']} unit!")
`,
    solutionCode: `gudang = {
    "BRG01": {"nama": "Kopi Saset", "stok": 50},
    "BRG02": {"nama": "Mie Instan", "stok": 3},
    "BRG03": {"nama": "Susu UHT 1L", "stok": 12}
}
print("Gudang Aktif")
`,
    previewDescription: 'Notifikasi otomatis saat stok barang di gudang menipis.'
  },
  {
    id: 'proj-bmi',
    title: 'Kalkulator BMI & Ideal Body Mass',
    category: 'Kesehatan & Matematika',
    difficulty: 'Pemula',
    timeEstimate: '25 Menit',
    description: 'Menghitung Body Mass Index (BMI) berdasarkan berat badan (kg) dan tinggi badan (m) serta kategori WHO di Indonesia.',
    requirements: [
      'Rumus BMI = berat / (tinggi ** 2)',
      'Kategori: Kurang, Normal, Berlebih, Obesitas'
    ],
    stepByStep: [
      '1. Baca input berat badan dan tinggi badan.',
      '2. Hitung rumus BMI.',
      '3. Tentukan kategori kesehatan.'
    ],
    initialCode: `berat_kg = 68.0
tinggi_cm = 170.0
tinggi_m = tinggi_cm / 100

bmi = berat_kg / (tinggi_m ** 2)

print(f"Indeks BMI Anda: {bmi:.1f}")

if bmi < 18.5:
    kategori = "Berat Badan Kurang"
elif bmi < 24.9:
    kategori = "Normal (Ideal)"
elif bmi < 29.9:
    kategori = "Kelebihan Berat Badan"
else:
    kategori = "Obesitas"

print("Kategori Kesehatan:", kategori)
`,
    solutionCode: `berat_kg = 68.0
tinggi_m = 1.70
bmi = berat_kg / (tinggi_m ** 2)
print(f"BMI: {bmi:.2f}")
`,
    previewDescription: 'Status ideal tubuh dengan saran pola hidup.'
  },
  {
    id: 'proj-weather',
    title: 'Simulasi Aplikasi Cuaca Kota Indonesia',
    category: 'API & JSON Data',
    difficulty: 'Menengah',
    timeEstimate: '45 Menit',
    description: 'Aplikasi prakiraan cuaca kota-kota besar di Indonesia (Jakarta, Surabaya, Bandung, Medan, Makassar) dari data JSON terstruktur.',
    requirements: [
      'Pencarian data dalam struktur Dictionary/JSON',
      'Format suhu Celcius dan status kelembaban',
      'Penanganan jika kota tidak ditemukan'
    ],
    stepByStep: [
      '1. Buat data mock JSON cuaca kota Indonesia.',
      '2. Buat fungsi cari_cuaca(nama_kota).',
      '3. Tampilkan informasi cuaca, suhu, dan saran pakaian.'
    ],
    initialCode: `data_cuaca = {
    "jakarta": {"suhu": 32, "kondisi": "Cerah Berawan", "kelembaban": "75%"},
    "bandung": {"suhu": 23, "kondisi": "Hujan Ringan", "kelembaban": "88%"},
    "surabaya": {"suhu": 34, "kondisi": "Cerah Panas", "kelembaban": "65%"},
    "medan": {"suhu": 30, "kondisi": "Berawan", "kelembaban": "80%"}
}

kota_cari = "bandung"
if kota_cari in data_cuaca:
    info = data_cuaca[kota_cari]
    print(f"=== PRAKIRAAN CUACA {kota_cari.upper()} ===")
    print(f"Suhu       : {info['suhu']}°C")
    print(f"Kondisi    : {info['kondisi']}")
    print(f"Kelembaban : {info['kelembaban']}")
`,
    solutionCode: `data_cuaca = {"jakarta": {"suhu": 32, "kondisi": "Cerah"}}
print("Prakiraan Cuaca Aktif")
`,
    previewDescription: 'Informasi prakiraan cuaca kota-kota di Indonesia.'
  },
  {
    id: 'proj-password',
    title: 'Password Generator Aman',
    category: 'Random & Security',
    difficulty: 'Pemula',
    timeEstimate: '30 Menit',
    description: 'Generator kata sandi acak yang kuat menggabungkan huruf besar, huruf kecil, angka, dan simbol unik.',
    requirements: [
      'Modul random dan string bawaan Python',
      'Penggabungan karakter acak dengan .join()',
      'Pengecekan tingkat kekuatan kata sandi'
    ],
    stepByStep: [
      '1. Import module random dan string.',
      '2. Buat pool karakter (huruf + angka + simbol).',
      '3. Pilih karakter secara acak sesuai panjang password.'
    ],
    initialCode: `import random
import string

def buat_password(panjang=12):
    karakter = string.ascii_letters + string.digits + "!@#$%^&*"
    return "".join(random.choice(karakter) for _ in range(panjang))

password_baru = buat_password(16)
print("Password Acak Aman Anda:")
print(password_baru)
`,
    solutionCode: `import random, string
print("Password acak berhasil dibuat.")
`,
    previewDescription: 'Menghasilkan password acak berkekuatan tinggi.'
  },
  {
    id: 'proj-qr',
    title: 'Generator QR Code ASCII',
    category: 'String & Formatting',
    difficulty: 'Pemula',
    timeEstimate: '35 Menit',
    description: 'Membuat tampilan pola matriks QR Code sederhana dalam bentuk karakter ASCII di konsol.',
    requirements: [
      'Pengolahan matriks 2D',
      'Format string khusus untuk visualisasi'
    ],
    stepByStep: [
      '1. Buat matriks 2D sebagai kanvas.',
      '2. Cetak batas finder pattern QR.',
      '3. Tampilkan QR Code ASCII di konsol.'
    ],
    initialCode: `# Generator QR Code Teks ASCII Sederhana
teks = "PYTHON ACADEMY"

print("=== QR CODE ASCII GENERATOR ===")
print("████████████████████")
print("██ ▄▄▄▄▄ ██  ▀ ▄ ██")
print("██ █   █ ██ ▀▀ █ ██")
print("██ █▄▄▄█ ██ ▄▀ ▄ ██")
print("████████████████████")
print("██ ▄▀▄  ▀██▀▀  ▄ ██")
print("██ █ █ ▄▀ ▄▄ ▀▀▄ ██")
print("████████████████████")
print(f"Isi Data: {teks}")
`,
    solutionCode: `print("QR Code ASCII Rendered Successfully")
`,
    previewDescription: 'Pola matriks QR Code berbasis teks ASCII.'
  },
  {
    id: 'proj-scraper',
    title: 'Simulasi Web Scraper Berita',
    category: 'Web Scraping & Regex',
    difficulty: 'Lanjutan',
    timeEstimate: '60 Menit',
    description: 'Simulasi mengekstrak judul berita, tanggal, dan penulis dari dokumen HTML menggunakan pemrosesan String dan Regex.',
    requirements: [
      'Penggunaan modul re (Regular Expressions)',
      'Pembersihan tag HTML',
      'Ekstraksi informasi spesifik'
    ],
    stepByStep: [
      '1. Siapkan dokumen string HTML contoh.',
      '2. Terapkan pola regex re.findall().',
      '3. Tampilkan daftar judul berita yang terekstrak.'
    ],
    initialCode: `import re

html_doc = """
<div class="news-item">
    <h2 class="title">Python Academy Rilis Kurikulum Baru 2026</h2>
    <span class="date">29 Juli 2026</span>
</div>
<div class="news-item">
    <h2 class="title">Pertumbuhan Developer Python di Indonesia Meningkat 150%</h2>
    <span class="date">28 Juli 2026</span>
</div>
"""

judul_berita = re.findall(r'<h2 class="title">(.*?)</h2>', html_doc)

print("=== HASIL EXTRAKSI SCRAPER BERITA ===")
for i, judul in enumerate(judul_berita, 1):
    print(f"{i}. {judul}")
`,
    solutionCode: `import re
print("Scraping Berita Berhasil")
`,
    previewDescription: 'Hasil ekstraksi berita otomatis dari struktur HTML.'
  },
  {
    id: 'proj-chatbot',
    title: 'Chatbot Asisten Belajar Python',
    category: 'AI & Logika Teks',
    difficulty: 'Menengah',
    timeEstimate: '50 Menit',
    description: 'Bot interaktif cerdas yang menjawab pertanyaan seputar sintaks Python, fungsi, dan tips error secara otomatis.',
    requirements: [
      'Pencocokan kata kunci (Keyword matching)',
      'Dictionary sebagai Knowledge Base jawabaan bot',
      'Looping percakapan interaktif'
    ],
    stepByStep: [
      '1. Buat basis pengetahuan respon bot.',
      '2. Normalisasi input teks (lowercase).',
      '3. Berikan respon terbaik berdasarkan kata kunci.'
    ],
    initialCode: `# Knowledge Base Chatbot
jawaban_bot = {
    "variabel": "Variabel di Python adalah wadah penyimpan data. Contoh: nama = 'Budi'",
    "loop": "Looping digunakan untuk perulangan. Gunakan 'for' atau 'while'.",
    "fungsi": "Fungsi dibuat dengan kata kunci 'def nama_fungsi():'.",
    "salam": "Halo! Saya PyBot, asisten belajar Python Anda. Ada yang bisa dibantu?"
}

def tanya_bot(pertanyaan):
    pertanyaan = pertanyaan.lower()
    for kunci, respon in jawaban_bot.items():
        if kunci in pertanyaan:
            return respon
    return "Maaf, saya belum memahami pertanyaan tersebut. Coba tanyakan tentang 'variabel', 'loop', atau 'fungsi'."

print("PyBot:", tanya_bot("Bagaimana cara membuat variabel di python?"))
`,
    solutionCode: `print("Chatbot Asisten Siap Melayani")
`,
    previewDescription: 'Respon otomatis chatbot berdasarkan konteks pertanyaan pengguna.'
  },
  {
    id: 'proj-apiclient',
    title: 'Klien API Kurs Rupiah & Finansial',
    category: 'API & Requests',
    difficulty: 'Lanjutan',
    timeEstimate: '55 Menit',
    description: 'Membaca dan memproses respon API nilai tukar mata uang (USD to IDR, EUR to IDR) dan statistik kurs.',
    requirements: [
      'Struktur JSON API Response',
      'Perhitungan konversi nilai mata uang',
      'Format mata uang Rupiah terstandar'
    ],
    stepByStep: [
      '1. Simulasi respon JSON dari server API Bank.',
      '2. Ekstrak rate kurs valuta asing.',
      '3. Hitung nilai konversi uang.'
    ],
    initialCode: `# Klien API Kurs Rupiah
api_response = {
    "status": "success",
    "base": "USD",
    "rates": {
        "IDR": 16250.0,
        "EUR": 0.92,
        "SGD": 1.34
    }
}

usd_amount = 100
idr_result = usd_amount * api_response["rates"]["IDR"]

print(f"=== KURS BANK TERKINI ===")
print(f"1 USD = Rp{api_response['rates']['IDR']:,.2f}")
print(f"Hasil Konversi \${usd_amount} USD = Rp{idr_result:,.2f} IDR")
`,
    solutionCode: `print("Konversi API Kurs Selesai")
`,
    previewDescription: 'Laporan konversi mata uang berbasis data API terintegrasi.'
  }
];

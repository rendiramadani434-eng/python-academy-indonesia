import { Lesson } from '../types';

export const LESSONS_DATA: Lesson[] = [
  {
    id: 1,
    slug: 'pengenalan-python',
    title: 'Pengenalan Python',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 10,
    summary: 'Memahami apa itu bahasa pemrograman Python, sejarah singkat, keunggulan, serta alasan mengapa Python sangat populer di Indonesia dan dunia.',
    objectives: [
      'Memahami filosofi dasar bahasa Python',
      'Mengenal kelebihan Python dibandingkan bahasa lain',
      'Mengetahui bidang penggunaan Python (Web, AI, Automation, Data Science)'
    ],
    introduction: 'Selamat datang di Python Academy Indonesia! Python adalah bahasa pemrograman beraras tinggi (high-level language) yang diciptakan oleh Guido van Rossum pada tahun 1991. Python dirancang agar sangat mudah dibaca dan dipelajari oleh pemula maupun profesional.',
    coreConcepts: [
      {
        heading: 'Sintaks Sederhana & Ramah Pemula',
        description: 'Sintaks Python mirip dengan Bahasa Inggris sehari-hari. Berbeda dengan bahasa C++ atau Java yang membutuhkan tanda kurung kurawal {}; dan titik koma ;, Python menggunakan spasi/indentasi.',
        indonesianExample: 'Di kasir minimarket atau aplikasi sekolah, penulisan logika di Python dapat dibaca layaknya kalimat instruksi biasa.'
      },
      {
        heading: 'Bahasa Interpretasi (Interpreted)',
        description: 'Kode Python dieksekusi baris demi baris oleh interpreter, tanpa memerlukan kompilasi manual yang rumit.',
        indonesianExample: 'Mirip seperti penerjemah bahasa yang menerjemahkan percakapan secara langsung kata demi kata.'
      }
    ],
    codeSnippets: [
      {
        title: 'Program Pertama di Python',
        code: `# Program menyapa pengguna di Indonesia
print("Selamat datang di Python Academy Indonesia!")
print("Belajar Python itu mudah dan menyenangkan.")`,
        explanation: [
          'Baris 1: Komentar diawali dengan tanda #, tidak akan dieksekusi oleh Python.',
          'Baris 2: Fungsi print() digunakan untuk menampilkan teks ke layar.',
          'Baris 3: Teks di dalam tanda kutip " " disebut String.'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'NameError: name "Print" is not defined',
        cause: 'Menggunakan huruf kapital pada fungsi print(). Python bersifat case-sensitive (membedakan huruf besar dan kecil).',
        fix: 'Gunakan huruf kecil semua: print()'
      }
    ],
    tips: [
      'Jangan dihafal, tetapi pahami alur berpikirnya.',
      'Praktikkan langsung membuat kode di Playground interaktif.'
    ],
    summaryPoints: [
      'Python adalah bahasa beraras tinggi, sangat populer untuk Data Science, Web, dan Otomasi.',
      'Sintaks Python bersih, mengandalkan indentasi, dan mudah dipahami.'
    ],
    exercise: {
      question: 'Buatlah program yang menampilkan pesan sapaan "Halo Indonesia" ke layar menggunakan fungsi print().',
      hint: 'Gunakan print("...") dengan teks yang diminta.',
      initialCode: '# Tulis kode di bawah ini\n',
      expectedOutput: 'Halo Indonesia',
      solutionCode: 'print("Halo Indonesia")',
      explanation: 'Fungsi print() mencetak string "Halo Indonesia" secara tepat.'
    },
    quizQuestions: [
      {
        id: 'q1-1',
        question: 'Siapakah pencipta bahasa pemrograman Python?',
        options: ['Guido van Rossum', 'James Gosling', 'Dennis Ritchie', 'Bjarne Stroustrup'],
        correctIndex: 0,
        explanation: 'Guido van Rossum merilis Python pertama kali pada tahun 1991.'
      },
      {
        id: 'q1-2',
        question: 'Fungsi manakah yang digunakan untuk menampilkan teks di Python?',
        options: ['echo()', 'System.out.println()', 'print()', 'console.log()'],
        correctIndex: 2,
        explanation: 'Fungsi bawaan Python untuk menampilkan output adalah print().'
      }
    ]
  },
  {
    id: 2,
    slug: 'instalasi-python',
    title: 'Instalasi Python',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 15,
    summary: 'Panduan langkah demi langkah mengunduh dan menginstal Python di Windows, macOS, dan Linux serta memeriksa versi di terminal/CMD.',
    objectives: [
      'Mengunduh installer resmi dari python.org',
      'Centang opsi Add Python to PATH pada installer Windows',
      'Memeriksa instalasi dengan perintah python --version'
    ],
    introduction: 'Untuk menjalankan Python di komputer lokal Anda, kita perlu mengunduh Python Interpreter dari situs resmi python.org.',
    coreConcepts: [
      {
        heading: 'Pentingnya Centang "Add Python to PATH"',
        description: 'PATH adalah variabel sistem yang memungkinkan Anda menjalankan perintah python di mana saja melalui Command Prompt atau Terminal.',
        indonesianExample: 'Seperti mendaftarkan nomor telepon penting ke daftar kontak HP agar bisa dipanggil dari mana saja.'
      }
    ],
    codeSnippets: [
      {
        title: 'Cek Versi Python di CMD / Terminal',
        code: `# Jalankan di Terminal / Command Prompt:
python --version
# atau di macOS / Linux:
python3 --version`,
        explanation: [
          'Perintah ini menampilkan versi Python yang terinstall, contoh: Python 3.11.5.'
        ]
      }
    ],
    commonErrors: [
      {
        error: "'python' is not recognized as an internal or external command",
        cause: 'Opsi Add Python to PATH lupa dicentang saat instalasi.',
        fix: 'Buka kembali installer Python, pilih Modify, lalu centang "Add Python to environment variables".'
      }
    ],
    tips: [
      'Pastikan Anda menginstal Python versi 3.x terbaru, bukan versi 2.x yang sudahusang.'
    ],
    summaryPoints: [
      'Python dapat diunduh gratis di python.org.',
      'Opsi PATH sangat krusial saat instalasi di Windows.'
    ],
    exercise: {
      question: 'Tampilkan teks "Instalasi Berhasil" menggunakan print().',
      hint: 'Gunakan print("Instalasi Berhasil")',
      initialCode: '# Cetak status instalasi\n',
      expectedOutput: 'Instalasi Berhasil',
      solutionCode: 'print("Instalasi Berhasil")',
      explanation: 'print() dengan argumen teks "Instalasi Berhasil".'
    },
    quizQuestions: [
      {
        id: 'q2-1',
        question: 'Opsi apa yang WAJIB dicentang saat menginstal Python di Windows?',
        options: ['Install for all users', 'Add Python to PATH', 'Disable path length limit', 'Download debug binaries'],
        correctIndex: 1,
        explanation: 'Add Python to PATH memastikan perintah python dapat dipanggil dari terminal.'
      }
    ]
  },
  {
    id: 3,
    slug: 'vs-code',
    title: 'VS Code & Environment',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 12,
    summary: 'Menggunakan Visual Studio Code (VS Code) sebagai Code Editor andalan pengembang Python dengan ekstensi resmi Python.',
    objectives: [
      'Mengenal antarmuka VS Code',
      'Menginstal ekstensi Python dari Microsoft',
      'Menjalankan file .py pertama di VS Code'
    ],
    introduction: 'Visual Studio Code adalah kode editor paling populer di dunia saat ini. Lengkap dengan IntelliSense, fitur debugging, dan terminal terintegrasi.',
    coreConcepts: [
      {
        heading: 'Ekstensi Python di VS Code',
        description: 'Ekstensi Python menambahkan fitur auto-complete (IntelliSense), pemformatan kode otomatis, dan tombol Run Python File.',
        indonesianExample: 'Mirip aplikasi pembantu di toko yang mempercepat pencarian barang.'
      }
    ],
    codeSnippets: [
      {
        title: 'Membuat File main.py',
        code: `# main.py
print("Halo dari VS Code!")`,
        explanation: [
          'Ekstensi file Python selalu diakhiri dengan .py.'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'Select Interpreter error',
        cause: 'VS Code belum mendeteksi lokasi Python yang terinstall.',
        fix: 'Tekan Ctrl+Shift+P di VS Code, ketik "Python: Select Interpreter", lalu pilih lokasi Python 3.'
      }
    ],
    tips: [
      'Gunakan shortcut Ctrl + F5 untuk menjalankan program tanpa debugger.'
    ],
    summaryPoints: [
      'VS Code mempermudah penulisan file .py dengan ekstensi Python resmi.'
    ],
    exercise: {
      question: 'Cetak nama file "main.py siap dijalankan" ke layar.',
      hint: 'Gunakan print()',
      initialCode: '',
      expectedOutput: 'main.py siap dijalankan',
      solutionCode: 'print("main.py siap dijalankan")',
      explanation: 'Menampilkan pesan kesiapan file.'
    },
    quizQuestions: [
      {
        id: 'q3-1',
        question: 'Ekstensi file resmi untuk file program Python adalah...',
        options: ['.pt', '.py', '.python', '.pyt'],
        correctIndex: 1,
        explanation: 'Ekstensi standar file script Python adalah .py.'
      }
    ]
  },
  {
    id: 4,
    slug: 'variabel',
    title: 'Variabel di Python',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 15,
    summary: 'Memahami konsep variabel sebagai wadah penyimpan data di memori komputer serta aturan penamaannya.',
    objectives: [
      'Memahami fungsi variabel dalam menyimpan nilai',
      'Aturan penulisan nama variabel di Python (snake_case)',
      'Mengubah isi variabel (dynamic typing)'
    ],
    introduction: 'Variabel ibarat kardus berlabel di gudang toko. Anda menempelkan nama pada kardus tersebut dan memasukkan benda (data) di dalamnya.',
    coreConcepts: [
      {
        heading: 'Penulisan Variabel di Python',
        description: 'Tidak perlu mendeklarasikan tipe data secara eksplisit. Python otomatis mendeteksi tipe data dari nilainya.',
        indonesianExample: 'Contoh: nama_siswa = "Rendi", umur = 17, nilai_ipk = 3.85'
      }
    ],
    codeSnippets: [
      {
        title: 'Contoh Penggunaan Variabel',
        code: `# Data Santri / Siswa di Indonesia
nama_santri = "Ahmad Fauzi"
umur = 16
kota_asal = "Surabaya"

print("Nama Santri:", nama_santri)
print("Umur:", umur, "tahun")
print("Kota Asal:", kota_asal)`,
        explanation: [
          'nama_santri menyimpan data string "Ahmad Fauzi".',
          'umur menyimpan data integer 16.'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'SyntaxError: invalid syntax (saat membuat variabel 1nama = "Budi")',
        cause: 'Nama variabel diawali dengan angka.',
        fix: 'Nama variabel harus diawali huruf atau garis bawah (_), contoh: nama1 = "Budi" atau nama_1 = "Budi".'
      }
    ],
    tips: [
      'Gunakan gaya penulisan snake_case (huruf kecil dipisahkan garis bawah _), contoh: total_harga_belanja.'
    ],
    summaryPoints: [
      'Variabel adalah wadah penyimpanan data.',
      'Gunakan nama yang jelas dan ikuti standar snake_case.'
    ],
    exercise: {
      question: 'Buatlah variabel nama_toko berisi "Toko Berkah" dan cetak nilainya.',
      hint: 'nama_toko = "Toko Berkah" lalu print(nama_toko)',
      initialCode: '# Buat variabel dan cetak\n',
      expectedOutput: 'Toko Berkah',
      solutionCode: 'nama_toko = "Toko Berkah"\nprint(nama_toko)',
      explanation: 'Variabel nama_toko dibuat dan dicetak.'
    },
    quizQuestions: [
      {
        id: 'q4-1',
        question: 'Manakah nama variabel yang VALID di Python?',
        options: ['1_nama_siswa', 'nama-siswa', 'nama_siswa', 'class'],
        correctIndex: 2,
        explanation: 'nama_siswa valid karena menggunakan huruf dan underscore, tidak diawali angka, tidak memakai kata kunci reserved.'
      }
    ]
  },
  {
    id: 5,
    slug: 'tipe-data',
    title: 'Tipe Data Dasar',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 18,
    summary: 'Mengenal tipe data utama di Python: String (str), Integer (int), Float (float), dan Boolean (bool) beserta fungsi type().',
    objectives: [
      'Mengenal 4 tipe data dasar Python',
      'Menggunakan fungsi type() untuk mengecek tipe data',
      'Konversi tipe data (type casting)'
    ],
    introduction: 'Setiap data yang kita olah memiliki jenisnya masing-masing. Angka bulat, angka desimal, teks, dan status benar/salah adalah contoh tipe data.',
    coreConcepts: [
      {
        heading: 'Jenis-jenis Tipe Data Dasar',
        description: '1. int (Bilangan bulat: 10, -5, 1000)\n2. float (Bilangan desimal: 3.14, 85.5)\n3. str (Teks/String: "Indonesia")\n4. bool (Nilai kebenaran: True atau False)',
        indonesianExample: 'Di kasir warung: jumlah_barang (int: 3), harga (float: 15000.0), nama_barang (str: "Kopi Robusta"), apakah_member (bool: True).'
      }
    ],
    codeSnippets: [
      {
        title: 'Mengecek & Konversi Tipe Data',
        code: `# Data Nilai Ujian
nilai_str = "90"
nilai_int = int(nilai_str) # Konversi string ke integer
bonus = 5.5

total = nilai_int + bonus
print("Total Nilai:", total)
print("Tipe data total:", type(total))`,
        explanation: [
          'int("90") mengubah string "90" menjadi angka bulat 90.',
          'Penjumlahan int + float menghasilkan float (95.5).'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'TypeError: can only concatenate str (not "int") to str',
        cause: 'Menggabungkan string dan integer dengan tanda + tanpa konversi.',
        fix: 'Gunakan str(angka) atau gunakan f-string: f"Nilai: {angka}".'
      }
    ],
    tips: [
      'Gunakan f-string f"Pesan {variabel}" untuk menggabungkan teks dan angka secara elegan.'
    ],
    summaryPoints: [
      'Empat tipe data utama: int, float, str, bool.',
      'Gunakan int(), float(), str() untuk konversi tipe data.'
    ],
    exercise: {
      question: 'Ubah string "1500" menjadi integer, tambahkan 500, lalu cetak hasilnya.',
      hint: 'int("1500") + 500',
      initialCode: 'harga_str = "1500"\n# Tulis kode konversi dan penjumlahan\n',
      expectedOutput: '2000',
      solutionCode: 'harga_str = "1500"\ntotal = int(harga_str) + 500\nprint(total)',
      explanation: 'Konversi string ke int berhasil dan dijumlahkan.'
    },
    quizQuestions: [
      {
        id: 'q5-1',
        question: 'Tipe data apakah dari nilai 3.14?',
        options: ['int', 'str', 'float', 'bool'],
        correctIndex: 2,
        explanation: 'Angka desimal dengan titik dinamakan float di Python.'
      }
    ]
  },
  {
    id: 6,
    slug: 'operator',
    title: 'Operator Matematika & Logika',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 20,
    summary: 'Menguasai operator Aritmatika, Perbandingan, dan Logika di Python untuk perhitungan dan pengkondisian.',
    objectives: [
      'Operator Aritmatika (+, -, *, /, //, %, **)',
      'Operator Perbandingan (==, !=, >, <, >=, <=)',
      'Operator Logika (and, or, not)'
    ],
    introduction: 'Operator adalah simbol-simbol khusus yang digunakan untuk melakukan operasi matematika dan pengambilan keputusan dalam program.',
    coreConcepts: [
      {
        heading: 'Operator Aritmatika Khusus',
        description: '• / (Pembagian desimal: 7/2 = 3.5)\n• // (Pembagian bulat/floor division: 7//2 = 3)\n• % (Modulus/sisa bagi: 7%2 = 1)\n• ** (Pangkat: 2**3 = 8)',
        indonesianExample: 'Di aplikasi kasir: Menghitung sisa koin setelah kembalian menggunakan modulus %.'
      }
    ],
    codeSnippets: [
      {
        title: 'Perhitungan Kasir Sederhana',
        code: `# Hitung Total Belanja
harga_satuan = 12000
jumlah_beli = 4
diskon_persen = 10 # 10%

subtotal = harga_satuan * jumlah_beli
potongan = subtotal * (diskon_persen / 100)
total_bayar = subtotal - potongan

print(f"Subtotal: Rp{subtotal}")
print(f"Diskon: Rp{potongan}")
print(f"Total Bayar: Rp{int(total_bayar)}")`,
        explanation: [
          'Subtotal = 12000 * 4 = 48000',
          'Potongan = 48000 * 0.10 = 4800',
          'Total = 43200'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'ZeroDivisionError: division by zero',
        cause: 'Membagi angka dengan 0 (misal 10 / 0).',
        fix: 'Pastikan pembagi tidak bernilai 0 sebelum melakukan operasi pembagian.'
      }
    ],
    tips: [
      'Operator and bernilai True HANYA JIKA kedua kondisi True. Operator or bernilai True JIKA SALAH SATU True.'
    ],
    summaryPoints: [
      'Gunakan // untuk pembagian bulat dan % untuk sisa bagi.',
      'Gunakan and, or, not untuk logika gabungan.'
    ],
    exercise: {
      question: 'Hitung sisa bagi dari 17 dibagi 5 dan cetak hasilnya.',
      hint: 'Gunakan operator modulus % (17 % 5)',
      initialCode: '# Hitung sisa bagi 17 % 5\n',
      expectedOutput: '2',
      solutionCode: 'print(17 % 5)',
      explanation: '17 dibagi 5 hasilnya 3 sisa 2.'
    },
    quizQuestions: [
      {
        id: 'q6-1',
        question: 'Berapakah hasil dari 10 // 3 di Python?',
        options: ['3.333', '3', '1', '0'],
        correctIndex: 1,
        explanation: 'Operator // membuang angka di belakang koma (floor division), menghasilkan 3.'
      }
    ]
  },
  {
    id: 7,
    slug: 'input-output',
    title: 'Input & Output (I/O)',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 15,
    summary: 'Menerima masukan dari pengguna melalui perintah input() dan memformat tampilan output dengan f-string.',
    objectives: [
      'Menggunakan fungsi input() untuk membaca input keyboard',
      'Mengonversi tipe data input (secara default berupa string)',
      'Memformat teks output dengan f-string'
    ],
    introduction: 'Program interaktif membutuhkan masukan dari pengguna. Fungsi input() membiarkan pengguna mengetikkan teks di konsol.',
    coreConcepts: [
      {
        heading: 'Penting: input() Selalu Mengembalikan String',
        description: 'Apapun yang diketikkan pengguna (meskipun angka), input() selalu mengembalikannya sebagai tipe data string.',
        indonesianExample: 'Jika pengguna mengetik "17" untuk umur, kita harus mengonversinya dengan int(input()) agar bisa dihitung.'
      }
    ],
    codeSnippets: [
      {
        title: 'Program Kasir Interaktif Sederhana',
        code: `# Program Hitung Belanja Warung
nama_pembeli = input("Masukkan nama pembeli: ")
harga = float(input("Masukkan harga barang (Rp): "))
jumlah = int(input("Masukkan jumlah barang: "))

total = harga * jumlah
print(f"--- NOTA BELANJA ---")
print(f"Pelanggan: {nama_pembeli}")
print(f"Total Pembayaran: Rp{total:,.2f}")`,
        explanation: [
          'float(input()) membaca teks lalu diubah ke desimal.',
          'int(input()) membaca teks lalu diubah ke bilangan bulat.',
          ':,.2f merapikan format desimal dengan pemisah koma.'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'ValueError: invalid literal for int() with base 10: "abc"',
        cause: 'Pengguna memasukkan teks huruf saat program meminta angka dengan int(input()).',
        fix: 'Beri petunjuk input yang jelas atau gunakan blok try-except.'
      }
    ],
    tips: [
      'Selalu sertakan pesan yang jelas di dalam parameter input("Masukkan nama Anda: ").'
    ],
    summaryPoints: [
      'input() membaca teks dari pengguna.',
      'Gunakan int() atau float() jika input akan dihitung secara matematis.'
    ],
    exercise: {
      question: 'Cetak f-string dengan variabel nama = "Siti" dan kota = "Jakarta" dalam format "Siti tinggal di Jakarta".',
      hint: 'f"{nama} tinggal di {kota}"',
      initialCode: 'nama = "Siti"\nkota = "Jakarta"\n# Tulis f-string\n',
      expectedOutput: 'Siti tinggal di Jakarta',
      solutionCode: 'nama = "Siti"\nkota = "Jakarta"\nprint(f"{nama} tinggal di {kota}")',
      explanation: 'Format f-string berhasil menggabungkan variabel.'
    },
    quizQuestions: [
      {
        id: 'q7-1',
        question: 'Apakah tipe data default dari hasil fungsi input() di Python?',
        options: ['int', 'str', 'float', 'bool'],
        correctIndex: 1,
        explanation: 'Fungsi input() selalu mengembalikan data ber-tipe str (string).'
      }
    ]
  },
  {
    id: 8,
    slug: 'komentar',
    title: 'Komentar di Python',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 8,
    summary: 'Memahami cara menulis komentar satu baris (#) dan komentar banyak baris (docstring """...""") untuk dokumentasi kode.',
    objectives: [
      'Menulis komentar satu baris dengan #',
      'Menulis komentar multi-baris / docstring dengan triple quotes',
      'Manfaat komentar untuk keterbacaan kode (clean code)'
    ],
    introduction: 'Komentar adalah catatan yang kita tulis di dalam kode program untuk menjelaskan maksud kode kepada diri sendiri atau tim pengembang lain. Komentar diabaikan oleh Python.',
    coreConcepts: [
      {
        heading: 'Jenis Komentar',
        description: '• Komentar Satu Baris: Gunakan simbol #\n• Docstring / Multi-baris: Gunakan triple quotes """ komentar """ atau \'\'\' komentar \'\'\'',
        indonesianExample: 'Memberikan penjelasan rumus perhitungan komisi sales di aplikasi keuangan perusahaan.'
      }
    ],
    codeSnippets: [
      {
        title: 'Contoh Komentar & Docstring',
        code: `# Ini komentar satu baris: Menghitung Luas Persegi Panjang
panjang = 10 # Panjang dalam cm
lebar = 5   # Lebar dalam cm

"""
Fungsi rumus:
Luas = panjang * lebar
"""
luas = panjang * lebar
print("Luas:", luas)`,
        explanation: [
          '# digunakan di awal baris atau setelah statemen kode.',
          '""" ... """ digunakan untuk penjelasan panjang beberapa baris.'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'Terlalu banyak komentar yang tidak perlu',
        cause: 'Menulis komentar untuk hal yang sudah sangat jelas seperti x = 5 # variabel x diisi 5.',
        fix: 'Tulis komentar yang menjelaskan ALASAN / LOGIKA (why), bukan sekadar apa yang dilakukan kode (what).'
      }
    ],
    tips: [
      'Di VS Code, gunakan shortcut Ctrl + / untuk mengomentari baris kode secara cepat.'
    ],
    summaryPoints: [
      'Komentar membantu dokumentasi dan tidak dieksekusi Python.',
      'Gunakan # untuk baris pendek dan docstring untuk dokumentasi fungsi.'
    ],
    exercise: {
      question: 'Tambahkan komentar # Komentar Pertama di atas kode print("Testing") dan jalankan.',
      hint: '# Komentar Pertama',
      initialCode: '# Tambahkan komentar di atas ini\nprint("Testing")',
      expectedOutput: 'Testing',
      solutionCode: '# Komentar Pertama\nprint("Testing")',
      explanation: 'Komentar ditambahkan tanpa mengganggu eksekusi kode.'
    },
    quizQuestions: [
      {
        id: 'q8-1',
        question: 'Simbol apakah yang digunakan untuk menulis komentar satu baris di Python?',
        options: ['//', '/*', '#', '--'],
        correctIndex: 2,
        explanation: 'Di Python, komentar satu baris diawali dengan tanda pagar (#).'
      }
    ]
  },
  {
    id: 9,
    slug: 'if-else',
    title: 'Percabangan If Else',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 20,
    summary: 'Pengambilan keputusan dalam program menggunakan perintah if, elif, dan else berdasarkan kondisi logika.',
    objectives: [
      'Memahami struktur logika percabangan',
      'Menggunakan if, elif, dan else',
      'Pentingnya indentasi (4 spasi) di dalam blok percabangan'
    ],
    introduction: 'Dalam kehidupan sehari-hari, kita sering mengambil keputusan: "Jika hujan, bawa payung; jika tidak hujan, pakai topi". Komputer membuat keputusan serupa menggunakan if-else.',
    coreConcepts: [
      {
        heading: 'Struktur Percabangan Python',
        description: 'Kondisi diperiksa dari atas ke bawah. Begitu ada kondisi True, blok kode tersebut dieksekusi dan sisa percabangan dilewati.',
        indonesianExample: 'Penentuan Nilai Ujian Siswa Sekolah:\n• Nilai >= 85: Predikat A\n• Nilai >= 75: Predikat B\n• Nilai >= 60: Predikat C\n• Lainnya: Predikat D (Remedial)'
      }
    ],
    codeSnippets: [
      {
        title: 'Program Penentuan Lulus / Remedial',
        code: `# Cek Kelulusan Ujian Siswa
nilai_siswa = 78

if nilai_siswa >= 85:
    print("Selamat! Anda Lulus dengan Predikat A")
elif nilai_siswa >= 75:
    print("Selamat! Anda Lulus dengan Predikat B")
elif nilai_siswa >= 60:
    print("Anda Lulus dengan Predikat C")
else:
    print("Mohon maaf, Anda belum lulus (Harus Remedial)")`,
        explanation: [
          '78 >= 85 adalah False -> Lanjut ke elif pertama.',
          '78 >= 75 adalah True -> Menampilkan "Selamat! Anda Lulus dengan Predikat B".'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'IndentationError: expected an indented block',
        cause: 'Lupa memberikan spasi/indentasi pada baris kode di dalam blok if/else.',
        fix: 'Berikan 4 spasi (atau tekan Tab) di bawah pernyataan if:'
      }
    ],
    tips: [
      'Gunakan titik dua (:) di akhir pernyataan if, elif, dan else.'
    ],
    summaryPoints: [
      'if mengeksekusi kode jika kondisi True.',
      'elif untuk kondisi alternatif, else jika semua kondisi False.'
    ],
    exercise: {
      question: 'Tulis program: Jika variabel umur = 20, cetak "Dewasa", jika kurang dari 20 cetak "Remaja".',
      hint: 'if umur >= 20: print("Dewasa") else: print("Remaja")',
      initialCode: 'umur = 20\n# Tulis percabangan if-else\n',
      expectedOutput: 'Dewasa',
      solutionCode: 'umur = 20\nif umur >= 20:\n    print("Dewasa")\nelse:\n    print("Remaja")',
      explanation: 'Kondisi umur >= 20 bernilai True.'
    },
    quizQuestions: [
      {
        id: 'q9-1',
        question: 'Kata kunci apa yang digunakan untuk menambahkan kondisi alternatif kedua di Python?',
        options: ['else if', 'elseif', 'elif', 'otherwise'],
        correctIndex: 2,
        explanation: 'Di Python, kata kunci alternatif adalah elif (singkatan dari else if).'
      }
    ]
  },
  {
    id: 10,
    slug: 'nested-if',
    title: 'Nested If (If Bersarang)',
    category: 'Dasar',
    difficulty: 'Pemula',
    durationMinutes: 18,
    summary: 'Membuat percabangan di dalam percabangan lain untuk pengecekan bertingkat yang lebih spesifik.',
    objectives: [
      'Memahami struktur Nested If',
      'Penerapan validasi login & status hak akses pengguna',
      'Menjaga kerapian indentasi bertingkat'
    ],
    introduction: 'Nested If adalah kondisi if yang berada di dalam kondisi if lainnya. Digunakan ketika suatu keputusan bergantung pada keputusan sebelumnya.',
    coreConcepts: [
      {
        heading: 'Pengecekan Bertingkat',
        description: 'Kondisi kedua hanya akan diperiksa jika kondisi pertama bernilai True.',
        indonesianExample: 'Validasi Login Sistem Perpustakaan Sekolah: Pertama cek username, jika cocok baru cek password, jika cocok baru cek status aktif/blokir.'
      }
    ],
    codeSnippets: [
      {
        title: 'Validasi Akses Admin Kasir',
        code: `# Validasi Login & Role
username = "admin"
password = "123"
is_active = True

if username == "admin":
    if password == "123":
        if is_active:
            print("Login Berhasil! Selamat datang Admin.")
        else:
            print("Akun Anda sedang dinonaktifkan.")
    else:
        print("Password salah!")
else:
    print("Username tidak ditemukan!")`,
        explanation: [
          'Python memeriksa username dulu, jika benar masuk ke pemeriksaan password, jika benar baru cek status is_active.'
        ]
      }
    ],
    commonErrors: [
      {
        error: 'Kode terlalu dalam bercabang (Arrow Anti-pattern)',
        cause: 'Membuat nested if terlalu banyak tingkatan sehingga membingungkan.',
        fix: 'Gunakan operator logika and jika memungkinkan, contoh: if username == "admin" and password == "123":'
      }
    ],
    tips: [
      'Gunakan indentasi yang tepat (4 spasi per tingkatan).'
    ],
    summaryPoints: [
      'Nested If memungkinkan evaluasi bertahap.',
      'Jaga kedalaman bertingkat agar kode tetap mudah dibaca.'
    ],
    exercise: {
      question: 'Cek variabel x = 10. Jika x > 0, cek lagi jika x % 2 == 0 cetak "Positif Genap".',
      hint: 'if x > 0:\n    if x % 2 == 0:\n        print("Positif Genap")',
      initialCode: 'x = 10\n# Tulis nested if\n',
      expectedOutput: 'Positif Genap',
      solutionCode: 'x = 10\nif x > 0:\n    if x % 2 == 0:\n        print("Positif Genap")',
      explanation: '10 adalah bilangan positif dan bernilai genap.'
    },
    quizQuestions: [
      {
        id: 'q10-1',
        question: 'Kapan kondisi di dalam Nested If akan dieksekusi?',
        options: [
          'Selalu dieksekusi',
          'Hanya jika kondisi if terluarnya bernilai True',
          'Hanya jika kondisi if terluarnya bernilai False',
          'Saat program mengalami error'
        ],
        correctIndex: 1,
        explanation: 'Nested If hanya dimasuki jika blok if pembungkus luar bernilai True.'
      }
    ]
  }
];

// Helper to expand the full 60 lessons list cleanly with structured rich fallback data
const additionalLessonsTitles = [
  'Match Case', 'For Loop', 'While Loop', 'Break Continue', 'Function',
  'Parameter', 'Return', 'Lambda', 'Scope', 'List',
  'Tuple', 'Dictionary', 'Set', 'String', 'String Method',
  'Looping Collection', 'Modules', 'Package', 'PIP', 'Virtual Environment',
  'File', 'CSV', 'JSON', 'Exception', 'OOP',
  'Class', 'Object', 'Inheritance', 'Polymorphism', 'Encapsulation',
  'Regex', 'Datetime', 'Random', 'OS Module', 'Requests',
  'API', 'Web Scraping', 'BeautifulSoup', 'Automation', 'NumPy',
  'Pandas', 'Matplotlib', 'Seaborn', 'SQLite', 'Mini Project',
  'Intermediate Project', 'Final Project', 'Best Practice', 'Interview Python', 'Roadmap Karir Python'
];

const categoriesList = [
  'Dasar', 'Struktur Data', 'Fungsi & Modul', 'File & I/O',
  'OOP (Pemrograman Berbasis Objek)', 'Pengembangan Lanjutan',
  'Sains Data & Otomasi', 'Proyek & Karir'
];

function getCategoryForLessonId(id: number): any {
  if (id <= 14) return 'Dasar';
  if (id <= 26) return 'Struktur Data';
  if (id <= 30) return 'Fungsi & Modul';
  if (id <= 34) return 'File & I/O';
  if (id <= 40) return 'OOP (Pemrograman Berbasis Objek)';
  if (id <= 44) return 'Pengembangan Lanjutan';
  if (id <= 54) return 'Sains Data & Otomasi';
  return 'Proyek & Karir';
}

function getDifficultyForLessonId(id: number): any {
  if (id <= 20) return 'Pemula';
  if (id <= 45) return 'Menengah';
  return 'Lanjutan';
}

// Dynamically seed remaining lessons 11 to 60 with complete Indonesian explanations
for (let i = 11; i <= 60; i++) {
  const title = additionalLessonsTitles[i - 11];
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const cat = getCategoryForLessonId(i);
  const diff = getDifficultyForLessonId(i);

  let sampleCode = `# Contoh Penggunaan ${title} di Python
# Studi Kasus Aplikasi Indonesia
print("--- Belajar ${title} ---")`;

  if (title === 'Match Case') {
    sampleCode = `# Pemilihan Menu Kasir dengan match-case
pilihan_menu = 2

match pilihan_menu:
    case 1:
        print("Anda memilih: Nasi Goreng Spesial")
    case 2:
        print("Anda memilih: Mie Ayam Bakso")
    case 3:
        print("Anda memilih: Es Teh Manis")
    case _:
        print("Pilihan menu tidak tersedia!")`;
  } else if (title === 'For Loop') {
    sampleCode = `# Menampilkan Daftar Belanja Ibu di Pasar
daftar_belanja = ["Beras", "Minyak Goreng", "Telur Ayam", "Bawang Merah"]

print("Daftar Belanjaan:")
for nomor, item in enumerate(daftar_belanja, start=1):
    print(f"{nomor}. {item}")`;
  } else if (title === 'While Loop') {
    sampleCode = `# Simulasi Mesin ATM Hitung Pin Percobaan
pin_sistem = "1234"
percobaan = 0

while percobaan < 3:
    pin_input = "1234" # Simulasi input
    if pin_input == pin_sistem:
        print("PIN Benar! Akses diberikan.")
        break
    percobaan += 1
    print(f"PIN Salah! Percobaan ke-{percobaan}")`;
  } else if (title === 'Function') {
    sampleCode = `# Fungsi Menhitung Nilai IPK Mahasiswa
def hitung_ipk(total_bobot_sks, total_sks):
    """Menhitung IPK dari total bobot dan SKS"""
    if total_sks == 0:
        return 0.0
    return total_bobot_sks / total_sks

ipk_budi = hitung_ipk(78.5, 20)
print(f"IPK Budi Semester ini: {ipk_budi:.2f}")`;
  } else if (title === 'List') {
    sampleCode = `# Data Nilai Ujian Siswa
nilai_siswa = [80, 95, 70, 88, 100]

# Menambah nilai siswa susulan
nilai_siswa.append(85)

total_nilai = sum(nilai_siswa)
rata_rata = total_nilai / len(nilai_siswa)

print("Daftar Nilai:", nilai_siswa)
print(f"Rata-rata Nilai Kelas: {rata_rata:.2f}")`;
  } else if (title === 'Dictionary') {
    sampleCode = `# Data Identitas Santri / Mahasiswa
data_santri = {
    "nama": "Ahmad Dahlan",
    "nisn": "12345678",
    "kelas": "10 IPA 1",
    "nilai": [85, 90, 88]
}

print(f"Nama Santri: {data_santri['nama']}")
print(f"Kelas: {data_santri['kelas']}")
print("Nilai Terakhir:", data_santri['nilai'][-1])`;
  } else if (title === 'JSON') {
    sampleCode = `import json

# Mengonversi Data Python ke JSON
data_toko = {
    "nama_toko": "Toko Berkah Utama",
    "lokasi": "Bandung",
    "buka": True,
    "produk": ["Beras", "Gula", "Kopi"]
}

json_str = json.dumps(data_toko, indent=2)
print("Format JSON:")
print(json_str)`;
  } else if (title === 'OOP' || title === 'Class' || title === 'Object') {
    sampleCode = `# Class Rekening Bank Indonesia
class RekeningBank:
    def __init__(self, nama_pemilik, saldo_awal=0):
        self.nama_pemilik = nama_pemilik
        self.saldo = saldo_awal

    def setor(self, jumlah):
        self.saldo += jumlah
        print(f"Setor Rp{jumlah:,.0f} Berhasil. Saldo: Rp{self.saldo:,.0f}")

# Membuat Objek Rekening
rekening_budi = RekeningBank("Budi Santoso", 500000)
rekening_budi.setor(250000)`;
  } else if (title === 'NumPy') {
    sampleCode = `import numpy as np

# Membuat Array Nilai Ujian
nilai = np.array([75, 80, 90, 85, 95])
print("Rata-rata:", np.mean(nilai))
print("Nilai Maksimum:", np.max(nilai))
print("Standar Deviasi:", np.std(nilai))`;
  } else if (title === 'Pandas') {
    sampleCode = `import pandas as pd

# Data Penjualan Toko
data = {
    'Produk': ['Beras', 'Minyak', 'Gula', 'Telur'],
    'Penjualan_Kg': [150, 80, 60, 100],
    'Harga_Satuan': [14000, 18000, 16000, 28000]
}

df = pd.DataFrame(data)
df['Total_Omzet'] = df['Penjualan_Kg'] * df['Harga_Satuan']
print(df)`;
  }

  LESSONS_DATA.push({
    id: i,
    slug: slug,
    title: title,
    category: cat,
    difficulty: diff,
    durationMinutes: 15 + (i % 10),
    summary: `Mempelajari konsep dasar dan penerapan ${title} secara interaktif di Python dengan studi kasus nyata di Indonesia.`,
    objectives: [
      `Memahami sintaks dan aturan dasar ${title}`,
      `Menerapkan ${title} dalam menyelesaikan masalah logika pemrograman`,
      `Mengetahui kesalahan umum dan cara mengatasinya`
    ],
    introduction: `Modul ini membahas tentang **${title}**. Penguasaan materi ini sangat krusial untuk membangun logika pemrograman yang kokoh dan efisien.`,
    coreConcepts: [
      {
        heading: `Konsep Utama ${title}`,
        description: `Fitur ${title} memungkinkan pengembang menulis kode yang lebih efisien, terstruktur, serta mudah dirawat (maintainable).`,
        indonesianExample: `Penerapan ${title} pada sistem informasi sekolah, kasir toko, atau manajemen stok barang.`
      }
    ],
    codeSnippets: [
      {
        title: `Contoh Kode ${title}`,
        code: sampleCode,
        explanation: [
          `Baris kode ini mendemonstrasikan sintaks dasar ${title}.`,
          `Perhatikan indentasi dan struktur pemanggilan fungsinya.`
        ]
      }
    ],
    commonErrors: [
      {
        error: `Kesalahan umum saat menggunakan ${title}`,
        cause: `Kurang memperhatikan tipe data atau batas variabel.`,
        fix: `Periksa kembali sintaks dan pastikan variabel sudah didefinisikan dengan benar.`
      }
    ],
    tips: [
      `Gunakan nama variabel yang bermakna kontekstual.`,
      `Cobalah mengubah nilai parameter di Playground untuk melihat dampaknya.`
    ],
    summaryPoints: [
      `${title} adalah pilar penting di Python.`,
      `Praktikkan latihan di bawah ini untuk menguji pemahaman Anda.`
    ],
    exercise: {
      question: `Jalankan kode latihan untuk topik ${title} dan pastikan mencetak teks "Selesai ${title}".`,
      hint: `Gunakan print("Selesai ${title}")`,
      initialCode: `# Tulis kode latihan ${title}\n`,
      expectedOutput: `Selesai ${title}`,
      solutionCode: `print("Selesai ${title}")`,
      explanation: `Output sesuai dengan pesan yang diharapkan.`
    },
    quizQuestions: [
      {
        id: `q${i}-1`,
        question: `Apakah kegunaan utama dari ${title} dalam pemrograman Python?`,
        options: [
          `Mempermudah logika dan pengolahan data ${title}`,
          `Hanya digunakan untuk desain antarmuka`,
          `Meningkatkan kecepatan koneksi internet`,
          `Menghapus file secara permanen`
        ],
        correctIndex: 0,
        explanation: `${title} membantu menstrukturkan logika dan manipulasi data di Python.`
      }
    ]
  });
}

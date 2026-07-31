import { BuiltinFunction, CheatSheetItem, Flashcard, GlossaryTerm, StandardLibModule } from '../types';

export const FLASHCARDS_DATA: Flashcard[] = [
  {
    id: 'fc-1',
    category: 'Sintaks Dasar',
    frontTitle: 'Cara Membuat Variabel',
    frontDesc: 'Bagaimana sintaks membuat variabel di Python tanpa tipe data eksplisit?',
    backCode: 'nama_siswa = "Budi"\numur = 17',
    backExplanation: 'Python menggunakan Dynamic Typing. Tipe data ditentukan otomatis dari nilainya.'
  },
  {
    id: 'fc-2',
    category: 'Fungsi & Input',
    frontTitle: 'Membaca Input Angka',
    frontDesc: 'Mengapa input() harus dibungkus dengan int() atau float()?',
    backCode: 'umur = int(input("Masukkan umur: "))',
    backExplanation: 'Fungsi input() selalu menghasilkan string. Untuk operasi angka, harus dikonversi terlebih dahulu.'
  },
  {
    id: 'fc-3',
    category: 'List & Collection',
    frontTitle: 'Menambah Elemen ke List',
    frontDesc: 'Metode apa yang digunakan untuk menambah item baru di akhir list?',
    backCode: 'buah = ["Apel", "Jeruk"]\nbuah.append("Mangga")',
    backExplanation: '.append() menambah satu elemen baru ke posisi paling akhir dari sebuah list.'
  },
  {
    id: 'fc-4',
    category: 'Percabangan',
    frontTitle: 'Mengecek Keberadaan Item',
    frontDesc: 'Operator apa yang digunakan untuk mengecek apakah item ada dalam list atau string?',
    backCode: 'if "Beras" in daftar_belanja:\n    print("Ada beras")',
    backExplanation: 'Operator "in" memeriksa keberadaan elemen dalam koleksi data.'
  },
  {
    id: 'fc-5',
    category: 'Dictionary',
    frontTitle: 'Mengambil Nilai dengan Aman',
    frontDesc: 'Bagaimana mengambil nilai dari Dictionary tanpa menyebabkan KeyError jika key tidak ada?',
    backCode: 'harga = data_toko.get("sepatu", 0)',
    backExplanation: 'Metode .get(key, default) mengembalikan nilai default jika key tidak ditemukan.'
  },
  {
    id: 'fc-6',
    category: 'Format String',
    frontTitle: 'F-String Formatting',
    frontDesc: 'Bagaimana cara menampilkan angka dengan 2 desimal di f-string?',
    backCode: 'nilai = 87.6543\nprint(f"Nilai: {nilai:.2f}")',
    backExplanation: 'Format :.2f membatasi tampilan desimal hingga 2 angka di belakang koma.'
  }
];

export const BUILTIN_FUNCTIONS: BuiltinFunction[] = [
  {
    name: 'print()',
    category: 'Input / Output',
    syntax: 'print(*objects, sep=" ", end="\\n")',
    description: 'Menampilkan satu atau lebih nilai ke konsol output.',
    example: 'print("Halo", "Indonesia", sep=" - ")'
  },
  {
    name: 'len()',
    category: 'Sekues & Koleksi',
    syntax: 'len(s)',
    description: 'Mengembalikan jumlah item (panjang) dari objek seperti string, list, tuple, atau dictionary.',
    example: 'panjang = len(["A", "B", "C"]) # Hasil: 3'
  },
  {
    name: 'range()',
    category: 'Sekues & Looping',
    syntax: 'range(start, stop, step)',
    description: 'Menghasilkan deret angka urut yang sering digunakan dalam perulangan for.',
    example: 'for i in range(1, 6): print(i)'
  },
  {
    name: 'sum()',
    category: 'Matematika',
    syntax: 'sum(iterable, start=0)',
    description: 'Menjumlahkan seluruh angka di dalam koleksi data.',
    example: 'total = sum([10, 20, 30]) # Hasil: 60'
  },
  {
    name: 'type()',
    category: 'Inspeksi Tipe Data',
    syntax: 'type(object)',
    description: 'Mengembalikan tipe data dari sebuah objek atau variabel.',
    example: 'print(type(3.14)) # Output: <class "float">'
  },
  {
    name: 'sorted()',
    category: 'Pengurutan Data',
    syntax: 'sorted(iterable, reverse=False)',
    description: 'Mengembalikan list baru yang sudah terurut tanpa mengubah koleksi asli.',
    example: 'angka_urut = sorted([5, 2, 9, 1]) # [1, 2, 5, 9]'
  }
];

export const STANDARD_LIB_MODULES: StandardLibModule[] = [
  {
    name: 'math',
    description: 'Modul operasi matematika tingkat lanjut seperti trigonometri, logaritma, dan pembulatan.',
    commonFunctions: ['math.sqrt()', 'math.ceil()', 'math.floor()', 'math.pi'],
    example: 'import math\nluas_lingkaran = math.pi * (7 ** 2)'
  },
  {
    name: 'random',
    description: 'Modul untuk membuat angka acak, memilih elemen acak, dan mengacak urutan list.',
    commonFunctions: ['random.randint()', 'random.choice()', 'random.shuffle()'],
    example: 'import random\ndadu = random.randint(1, 6)'
  },
  {
    name: 'datetime',
    description: 'Modul untuk mengolah tanggal, waktu, selisih hari, dan zona waktu.',
    commonFunctions: ['datetime.now()', 'strftime()', 'timedelta()'],
    example: 'from datetime import datetime\nsekarang = datetime.now()\nprint(sekarang.strftime("%d-%m-%Y %H:%M"))'
  },
  {
    name: 'json',
    description: 'Modul untuk membaca (parse) dan membuat string JSON.',
    commonFunctions: ['json.loads()', 'json.dumps()'],
    example: 'import json\ndata = json.loads(\'{"nama": "Rendi"}\')'
  },
  {
    name: 'os',
    description: 'Modul untuk berinteraksi dengan sistem operasi komputer (file, direktori, path).',
    commonFunctions: ['os.listdir()', 'os.mkdir()', 'os.path.exists()'],
    example: 'import os\nprint(os.listdir("."))'
  }
];

export const CHEAT_SHEET_ITEMS: CheatSheetItem[] = [
  {
    category: 'Struktur Data List',
    title: 'Operasi List Utama',
    code: `ls = [1, 2, 3]
ls.append(4)      # Tambah akhir
ls.insert(0, 99)  # Tambah index 0
ls.pop()          # Hapus & kembalikan elemen terakhir
ls.sort()         # Urutkan secara ascending`,
    description: 'List bersifat mutable (bisa diubah nilainya).'
  },
  {
    category: 'String Slicing',
    title: 'Memotong String (Slicing)',
    code: `teks = "INDONESIA"
print(teks[0:3])   # "IND"
print(teks[-3:])   # "SIA"
print(teks[::-1])  # "AISENODNI" (Dibalik)`,
    description: 'Sintaks slicing: [start : stop : step].'
  },
  {
    category: 'Dictionary Operasi',
    title: 'Iterasi Dictionary',
    code: `data = {"a": 1, "b": 2}
for key, val in data.items():
    print(f"Key: {key}, Val: {val}")`,
    description: 'Gunakan .items() untuk mendapatkan kunci dan nilai sekaligus.'
  },
  {
    category: 'List Comprehension',
    title: 'Membuat List Singkat',
    code: `kuadrat = [x**2 for x in range(1, 6)]
# Hasil: [1, 4, 9, 16, 25]`,
    description: 'Sintaks ringkas untuk membuat list baru dari iterasi.'
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Interpreter',
    definition: 'Program yang mengeksekusi kode Python baris demi baris secara langsung tanpa perlu kompilasi ke file biner terlebih dahulu.',
    category: 'Dasar'
  },
  {
    term: 'Indentasi',
    definition: 'Spasi di awal baris kode yang menentukan blok pernyataan di Python (umumnya 4 spasi).',
    category: 'Sintaks'
  },
  {
    term: 'Immutable',
    definition: 'Sifat objek yang nilainya tidak dapat diubah setelah dibuat (contoh: Tuple dan String).',
    category: 'Tipe Data'
  },
  {
    term: 'Mutable',
    definition: 'Sifat objek yang nilainya bisa diubah, ditambah, atau dihapus (contoh: List dan Dictionary).',
    category: 'Tipe Data'
  },
  {
    term: 'Docstring',
    definition: 'String dokumentasi khusus yang ditulis dengan tiga tanda kutip (""") di bawah definisi fungsi/class.',
    category: 'Dokumentasi'
  },
  {
    term: 'Pyodide',
    definition: 'Porting bahasa Python ke WebAssembly yang memungkinkan eksekusi kode Python secara penuh langsung di dalam browser.',
    category: 'WebAssembly'
  }
];

export const KEYBOARD_SHORTCUTS = [
  { key: 'Ctrl + Enter', action: 'Jalankan Kode di Playground' },
  { key: 'Ctrl + S', action: 'Simpan Kode / Catatan Materi' },
  { key: 'Ctrl + /', action: 'Toggle Komentar Baris Kode' },
  { key: 'Ctrl + F', action: 'Cari Materi & Istilah' },
  { key: 'Esc', action: 'Tutup Modal / Pop-up' }
];

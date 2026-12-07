import { ChapterCP, IKTPItem } from '../types/mpi';

export const SCHOOL_IDENTITY = {
  mataPelajaran: 'Bahasa Indonesia',
  faseJenjang: 'Fase B / SD',
  kelas: 'Kelas 3 (Semester Ganjil)',
  satuanPendidikan: 'SD Negeri Pagebarang 01',
  guru: 'GURU FA - GURU IY',
  tahunAjaran: '2026/2027',
  judulMpi: 'Ulangan Akhir Semester',
  modelPedagogis:
    'Pembelajaran Mendalam (Deep Learning: Berkesadaran, Bermakna, Menggembirakan) dipadukan dengan Pendekatan Konstruktivis & Mastery Learning (Memahami -> Mengaplikasi -> Merefleksi)',
  alasanModel:
    'Murid kelas 3 SD Fase B membutuhkan pengalaman konkret sebelum abstraksi kaidah bahasa (huruf kapital, kalimat tunggal S-P-O-K, fakta-fiksi, kalimat aktif-pasif). Siklus Memahami-Mengaplikasi-Merefleksi dengan umpan balik adaptif mencegah miskonsepsi berlanjut sebelum menghadapi UAS.',
};

export const SOURCE_TRANSPARENCY = {
  dokumenUtama: 'Modul / LKS Basindo SD/MI Kelas III Semester I - Cet. XII (18 halaman lampiran foto)',
  halamanTercakup: [
    'Halaman 13–15: Asesmen Sumatif Bab 1 (Ayo, Main!), Simulasi TKA Kelereng Kevin & Juwan, Mengelompokkan Gambar Benda, Huruf Kapital, Tanda Baca, Gagasan Pokok.',
    'Halaman 27–31: Asesmen Sumatif Bab 2 (Kawan Seiring), Simulasi TKA Kelinci & Kura-Kura, Kalimat Tunggal S-P-O-K, Remedial, Pengayaan, & Refleksi Diri.',
    'Halaman 32–34: Asesmen Sumatif Tengah Semester (ASTS) — Dongeng Ki Maulaya, Percakapan Citra & Nara, Huruf Kapital, Kalimat Tunggal, Kerja Sama.',
    'Halaman 58–60: Asesmen Sumatif Bab 4 (Senyum di Sekitarku) — Puisi Senyum & Aku Ingin Menjadi Guru, Ragam Ilustrasi, Kalimat Aktif & Pasif, Berpendapat, Teks Berbicara Melalui Telepon.',
    'Halaman 63–66: Asesmen Sumatif Akhir Semester (ASAS), Remedial & Keterampilan — Tanda Baca, Kalimat Tanya, Huruf Kapital Kebumen, Watak Tokoh, Puisi Guruku, Tokoh & Konflik, Kalimat Aktif/Pasif, Fabel, Deduktif, Membaca Puisi.',
  ],
  catatanKekosongan: [
    'Halaman materi inti Bab 1–4 bagian penjelasan awal dan halaman khusus Asesmen Sumatif Bab 3 (sekitar hal. 40–50) tidak termasuk dalam 18 foto lampiran. Untuk menjaga akurasi, materi Bab 3 (Ide Pokok, Permasalahan Tokoh, Berbicara Sopan) merujuk pada butir-butir ASAS hal. 63–66 & teks Telepon hal. 60, sedangkan Subbab 3.4 (Informasi dari Internet) ditandai secara transparan sebagai pelengkap kurikulum Fase B SD Kelas 3.',
    'Pada beberapa foto LKS terdapat coretan jawaban pensil murid (sebagian keliru, misalnya jawaban "Puisi" pada isian kalimat penjelas ide pokok di hal. 60). Seluruh kunci jawaban pada MPI ini telah diverifikasi ulang sesuai kaidah Bahasa Indonesia yang benar.',
  ],
};

export const CURRICULUM_CHAPTERS: ChapterCP[] = [
  {
    id: 'bab-1',
    number: 1,
    title: 'Ayo, Main!',
    cpLabel: 'BAB 1 / CP: Ayo, Main!',
    summary:
      'Mengelompokkan benda di lingkungan sekitar, menerapkan huruf kapital dan tanda baca dasar, menyampaikan gagasan secara santun, serta mengikuti instruksi permainan dan menemukan ide pokok.',
    cpCompetencies: [
      'Menemukan dan mengelompokkan gambar benda.',
      'Mengenal penggunaan huruf kapital dan tanda baca.',
      'Memahami sikap saat bermain dan jenis permainan.',
      'Menyampaikan gagasan dengan semangat.',
      'Memahami instruksi guru dan ide pokok dalam teks.',
    ],
    subbabs: [
      {
        id: '1.1.1',
        subbabNumber: '1.1',
        tpTitle: 'Mengelompokkan Gambar Benda',
        tpFormulation:
          'Peserta didik mampu menemukan dan mengelompokkan gambar benda berdasarkan tempat atau kegunaannya serta membedakan benda mati di sekitar.',
        iktpFormulation:
          'Mengidentifikasi gambar benda di kamar, dapur, halaman rumah, sekolah, dan kamar mandi serta menyebutkan contoh benda mati di kelas.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 15 (Menjodohkan & Uraian No. 1)',
        prerequisites: 'Mengenal nama benda sehari-hari di rumah dan di sekolah.',
        coreMaterial:
          'Pengelompokan benda berdasarkan lokasi dan fungsi (dapur, kamar tidur, kamar mandi, halaman, kelas) serta pengenalan benda mati.',
        contextExample:
          'Sendok-garpu di dapur; bantal di kamar; handuk-sabun di kamar mandi; pot tanaman di halaman; meja-kursi-papan tulis di kelas.',
        understandActivity:
          'Mengamati ilustrasi benda dan membaca ciri lokasi serta kegunaannya.',
        applyActivity:
          'Memainkan Game Edukasi "Kelompokkan Benda" dan menjodohkan gambar benda ke tempat yang tepat.',
        reflectActivity:
          'Menuliskan 3 benda mati di kelas dan merapikannya setelah belajar.',
        assessmentFormat: 'Pilihan Ganda, Menjodohkan, dan Isian Singkat',
        questionNumbers: 'No. 1 (PG), No. 29–32 (Menjodohkan Set 1), No. 41 (Isian)',
        successCriteria: 'Benar >= 75% pada identifikasi kelompok benda dan benda mati.',
        remedialStrategy: 'Mengulang kartu gambar benda per ruangan pada Lab Benda.',
        enrichmentStrategy: 'Mengklasifikasikan benda berdasarkan bahan pembuatnya (kayu, plastik, kain).',
      },
      {
        id: '1.2.1',
        subbabNumber: '1.2',
        tpTitle: 'Penggunaan Huruf Kapital dan Tanda Baca',
        tpFormulation:
          'Peserta didik mampu menggunakan huruf kapital dan tanda baca (titik, koma, tanda tanya, tanda seru) dengan tepat dalam kalimat.',
        iktpFormulation:
          'Menulis dan memperbaiki huruf kapital (awal kalimat, nama orang, nama tempat/kota, gelar, Tuhan) serta memilih tanda baca titik (.), koma (,), tanya (?), dan seru (!).',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 13–15, 33–34, 63–65',
        prerequisites: 'Mengenal abjad huruf besar dan huruf kecil serta kalimat berita, tanya, dan perintah.',
        coreMaterial:
          'Aturan huruf kapital (nama orang: Lina, Felix, Samuel, Jingga; kota: Kebumen, Semarang, Yogyakarta, Palembang; Jalan Madukoro; Stasiun Lawang) dan fungsi tanda baca (. , ? !).',
        contextExample:
          'Perbaikan kalimat "aku berasal dari kebumen" -> "Aku berasal dari Kebumen." dan "Di mana perpustakaan sekolah?"',
        understandActivity:
          'Membedakan fungsi tanda titik, koma, tanya, dan seru pada contoh kalimat.',
        applyActivity:
          'Menggunakan Lab Detektor Huruf Kapital & Tanda Baca untuk menyunting kalimat yang salah.',
        reflectActivity:
          'Memeriksa kembali huruf kapital pada nama sendiri dan teman sebangku.',
        assessmentFormat: 'Pilihan Ganda, Benar/Salah, Menjodohkan, Isian Singkat',
        questionNumbers: 'No. 2 (PG), No. 17–18 (B/S), No. 42 (Isian)',
        successCriteria: 'Mampu menyunting kesalahan kapital dan tanda baca dengan tepat.',
        remedialStrategy: 'Latihan terbimbing memilih 1 aturan kapital per kartu di Unit 1.2.',
        enrichmentStrategy: 'Menulis 3 kalimat berbeda (berita, tanya, perintah) dengan ejaan sempurna.',
      },
      {
        id: '1.3.1',
        subbabNumber: '1.3',
        tpTitle: 'Menyampaikan Gagasan',
        tpFormulation:
          'Peserta didik mampu menyampaikan gagasan dengan semangat dan santun serta memahami unsur pembentuk paragraf.',
        iktpFormulation:
          'Menunjukkan cara menyampaikan gagasan yang sopan dengan alasan jelas serta membedakan gagasan pokok dan gagasan pendukung.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 13–15 (B.3, B.5, D.5) & Hal. 13 (Pohon Apel)',
        prerequisites: 'Berani berbicara di depan teman dan menyimak pembicaraan orang lain.',
        coreMaterial:
          'Etika menyampaikan gagasan (sopan, argumen jelas, tidak memotong/menyerang pribadi) dan struktur paragraf (gagasan pokok sebagai dasar pengembangan paragraf + gagasan pendukung).',
        contextExample:
          'Membaca teks "Pohon Apel yang Baik" dan menemukan gagasan pokoknya, serta memilih cara berpendapat yang santun.',
        understandActivity:
          'Membandingkan cara penyampaian pendapat yang santun vs kurang santun.',
        applyActivity:
          'Simulasi menyusun gagasan dengan alasan logis pada kuis unit.',
        reflectActivity:
          'Menilai kebiasaan diri saat teman sedang berbicara di kelas.',
        assessmentFormat: 'Pilihan Ganda & Benar/Salah',
        questionNumbers: 'No. 3 (PG), No. 19 (B/S)',
        successCriteria: 'Memilih sikap santun dalam berpendapat dan mengenali gagasan pokok.',
        remedialStrategy: 'Mengulang contoh kalimat ajakan/pendapat santun pada Unit 1.3.',
        enrichmentStrategy: 'Menuliskan satu paragraf pendek berisi 1 gagasan pokok dan 2 pendukung.',
      },
      {
        id: '1.4.1',
        subbabNumber: '1.4',
        tpTitle: 'Mengenal dan Mengikuti Instruksi',
        tpFormulation:
          'Peserta didik mampu memahami instruksi guru, aturan keselamatan bermain/olahraga, serta isi teks bacaan sederhana.',
        iktpFormulation:
          'Mengikuti urutan instruksi permainan dan olahraga (pemanasan untuk mencegah cedera, lompat tali, petak umpet, berbagi kelereng) dan menjawab pertanyaan bacaan.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 13–15 (Petak Umpet, Lompat Tali, Simulasi TKA Kelereng Kevin & Juwan)',
        prerequisites: 'Mengenal permainan tradisional dan berhitung penjumlahan/selisih bilangan.',
        coreMaterial:
          'Memahami kalimat instruksi guru, pentingnya pemanasan agar tidak cedera, sikap rukun saat bermain, dan literasi-numerasi teks permainan (8 + 6 = 14 kelereng, selisih 2).',
        contextExample:
          'Teks Kevin (8 kelereng) dan Juwan (6 kelereng) bermain rukun di halaman rumah; permainan lompat tali.',
        understandActivity:
          'Menyusun flowchart langkah bermain aman dan pemanasan sebelum olahraga.',
        applyActivity:
          'Menyelesaikan tantangan Numerasi Kelereng & Instruksi Bermain di Lab.',
        reflectActivity:
          'Mengevaluasi sikap sportivitas dan rukun saat menang atau kalah bermain.',
        assessmentFormat: 'Pilihan Ganda & Isian Singkat',
        questionNumbers: 'No. 4 (PG), No. 43 (Isian)',
        successCriteria: 'Mampu mengikuti instruksi dan menghitung informasi teks dengan tepat.',
        remedialStrategy: 'Membaca ulang teks pendek kalimat demi kalimat dengan fitur audio suara.',
        enrichmentStrategy: 'Membuat 4 langkah instruksi permainan tradisional favorit.',
      },
    ],
  },
  {
    id: 'bab-2',
    number: 2,
    title: 'Kawan Seiring',
    cpLabel: 'BAB 2 / CP: Kawan Seiring',
    summary:
      'Memahami maksud gambar aktivitas bersama, menyusun kalimat tunggal berpola S-P-O-K, membedakan fakta dan fiksi, serta menulis cerita dengan alur awal, tengah, dan akhir.',
    cpCompetencies: [
      'Membaca cerita dan membedakan kalimat yang berupa fakta dan fiksi.',
      'Memahami kalimat tunggal.',
      'Menyimak dan mengikuti petunjuk guru.',
      'Memahami maksud sebuah gambar.',
      'Menulis cerita dengan bagian awal, tengah, dan akhir.',
    ],
    subbabs: [
      {
        id: '2.1.1',
        subbabNumber: '2.1',
        tpTitle: 'Memahami Maksud Gambar',
        tpFormulation:
          'Peserta didik mampu mengamati gambar dan menjelaskan kegiatan, sikap kerja sama, serta pesan yang terkandung di dalamnya.',
        iktpFormulation:
          'Menafsirkan gambar kegiatan bersama teman (menari, menggambar, piket membersihkan lingkungan, menolong teman, berterima kasih) menjadi kalimat yang tepat.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 28–32 (Gambar Yuri, menggambar, menjodohkan aktivitas hal. 29, ASTS Kerja Sama)',
        prerequisites: 'Mampu mengamati objek dan ekspresi tokoh dalam gambar.',
        coreMaterial:
          'Cara membaca gambar (siapa tokohnya, apa yang dilakukan, di mana tempatnya, apa nilai kebersamaannya).',
        contextExample:
          'Gambar anak-anak bergotong royong membersihkan halaman, membaca di perpustakaan, menolong teman jatuh dari sepeda.',
        understandActivity:
          'Mengamati ilustrasi kegiatan dan mengidentifikasi nilai kerja sama.',
        applyActivity:
          'Menjodohkan gambar aktivitas dengan kalimat deskripsi yang paling sesuai.',
        reflectActivity:
          'Menceritakan satu pengalaman menolong atau bekerja sama dengan teman.',
        assessmentFormat: 'Pilihan Ganda & Menjodohkan',
        questionNumbers: 'No. 5 (PG), No. 33–36 (Menjodohkan Set 2)',
        successCriteria: 'Mampu menafsirkan isi gambar dan sikap kerja sama secara akurat.',
        remedialStrategy: 'Latihan tanya jawab berpandu: Siapa? Sedang apa? Di mana?',
        enrichmentStrategy: 'Menulis 2 kalimat cerita berdasarkan gambar piket kelas.',
      },
      {
        id: '2.2.1',
        subbabNumber: '2.2',
        tpTitle: 'Kalimat Tunggal',
        tpFormulation:
          'Peserta didik mampu memahami ciri dan unsur kalimat tunggal serta menyusunnya dengan tepat.',
        iktpFormulation:
          'Mengidentifikasi Subjek (S), Predikat (P), Objek (O), dan Keterangan (K) serta membedakan kalimat tunggal dari kalimat majemuk yang memakai konjungsi.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 28–31 (Kalimat Tunggal, Pengayaan S-P-O-K) & Hal. 33–34',
        prerequisites: 'Mengenal kata benda (pelaku/objek) dan kata kerja (tindakan).',
        coreMaterial:
          'Kalimat tunggal berisi satu informasi dengan satu S dan satu P (pola S-P, S-P-O, S-P-O-K, S-P-Pel) tanpa kata penghubung antar-klausa (dan/kemudian/sementara).',
        contextExample:
          '"Rina membeli buku di toko buku" (S-P-O-K); "Ayah dan Niko bermain gitar di teras"; "Nesya menangis" (S-P).',
        understandActivity:
          'Mengurai kalimat menjadi kartu warna S, P, O, K.',
        applyActivity:
          'Merakit kalimat tunggal pada Lab Virtual S-P-O-K & menyusun kata acak.',
        reflectActivity:
          'Mengecek apakah kalimat buatan sendiri sudah memiliki Subjek dan Predikat.',
        assessmentFormat: 'Pilihan Ganda, Benar/Salah, Isian Singkat',
        questionNumbers: 'No. 6 (PG), No. 20–21 (B/S), No. 44 (Isian)',
        successCriteria: 'Tepat membedakan kalimat tunggal dan menentukan unsur S/P/O/K.',
        remedialStrategy: 'Berlatih membedah pola dasar 2-3 kata (S-P dan S-P-O) di Lab S-P-O-K.',
        enrichmentStrategy: 'Membuat 3 kalimat berpola lengkap S-P-O-K dengan keterangan waktu dan tempat.',
      },
      {
        id: '2.3.1',
        subbabNumber: '2.3',
        tpTitle: 'Menemukan Fakta dan Fiksi',
        tpFormulation:
          'Peserta didik mampu membedakan kalimat fakta dan kalimat fiksi dalam teks bacaan dan dongeng.',
        iktpFormulation:
          'Mengklasifikasikan pernyataan nyata yang dapat dibuktikan (fakta) dan pernyataan rekaan/khayalan seperti hewan berbicara dalam fabel (fiksi).',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 27 (TKA Kelinci & Kura-Kura), Hal. 28, 30, 32 (Ki Maulaya), Hal. 34',
        prerequisites: 'Pernah membaca teks pengetahuan alam sederhana dan cerita dongeng/fabel.',
        coreMaterial:
          'Ciri fakta (nyata, bisa dibuktikan, bisa dicek kebenarannya) vs ciri fiksi (khayalan, cerita rekaan, fabel di mana hewan bertingkah seperti manusia).',
        contextExample:
          'Fakta: "Kelinci adalah hewan mamalia pemakan tumbuhan." Fiksi: "Kelinci berkata, Aku pasti menang karena aku cepat!"',
        understandActivity:
          'Membandingkan dua kalimat tentang hewan yang sama: satu ilmiah (fakta) dan satu fabel (fiksi).',
        applyActivity:
          'Menilai pasangan kalimat pada simulasi detektor Fakta vs Fiksi.',
        reflectActivity:
          'Menyebutkan judul cerita fiksi yang pernah dibaca dan 1 fakta tentang hewan favorit.',
        assessmentFormat: 'Pilihan Ganda & Benar/Salah',
        questionNumbers: 'No. 7 (PG), No. 22–23 (B/S)',
        successCriteria: 'Mampu membedakan kalimat fakta dan fiksi tanpa tertukar.',
        remedialStrategy: 'Menggunakan pertanyaan uji: "Bisakah dilihat/dibuktikan di dunia nyata?"',
        enrichmentStrategy: 'Mengubah informasi fakta tentang hewan menjadi dialog fabel singkat.',
      },
      {
        id: '2.4.1',
        subbabNumber: '2.4',
        tpTitle: 'Menulis Cerita',
        tpFormulation:
          'Peserta didik mampu menyusun cerita pengalaman secara runtut dengan bagian awal, tengah, dan akhir.',
        iktpFormulation:
          'Mengurutkan peristiwa cerita dan melengkapi bagian awal (pengenalan), tengah (kejadian/masalah), dan akhir (penyelesaian/pesan) dalam cerita pengalaman.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 30 (Asesmen Keterampilan: cerita liburan), Hal. 31 (Refleksi No. 5), Hal. 65 (Pengalaman)',
        prerequisites: 'Mampu menulis kalimat tunggal berhuruf kapital dan tanda titik.',
        coreMaterial:
          'Pengalaman adalah hal-hal yang pernah kita alami. Cerita yang runtut memiliki Awal (siapa, kapan, di mana), Tengah (peristiwa utama), dan Akhir (kesan/penutup).',
        contextExample:
          'Cerita berlibur di rumah kakek/nenek atau bermain lompat tali Sarah dan Lisa dari sore hingga matahari tenggelam.',
        understandActivity:
          'Memetakan paragraf cerita menjadi 3 kotak: Awal, Tengah, Akhir.',
        applyActivity:
          'Menyusun urutan peristiwa acak menjadi cerita yang padu.',
        reflectActivity:
          'Menilai kelengkapan cerita sendiri menggunakan daftar periksa Awal-Tengah-Akhir.',
        assessmentFormat: 'Pilihan Ganda & Isian Singkat',
        questionNumbers: 'No. 8 (PG), No. 45 (Isian)',
        successCriteria: 'Mampu mengenali bagian awal-tengah-akhir serta makna pengalaman.',
        remedialStrategy: 'Mengisi kerangka cerita bergambar 3 langkah (Awal -> Tengah -> Akhir).',
        enrichmentStrategy: 'Menulis cerita pengalaman pribadi 3 paragraf lengkap dengan ejaan rapi.',
      },
    ],
  },
  {
    id: 'bab-3',
    number: 3,
    title: 'Pengobar Semangat',
    cpLabel: 'BAB 3 / CP: Pengobar Semangat',
    summary:
      'Menemukan ide pokok dalam teks, mengidentifikasi tokoh serta permasalahan (konflik) tokoh cerita, berbicara dengan sopan dalam komunikasi langsung maupun telepon, serta mengenali informasi aman dari internet.',
    cpCompetencies: [
      'Berbicara dengan sopan dan tepat.',
      'Menemukan ide pokok dalam teks.',
      'Menyebutkan permasalahan tokoh cerita.',
    ],
    subbabs: [
      {
        id: '3.1.1',
        subbabNumber: '3.1',
        tpTitle: 'Ide Pokok dalam Teks',
        tpFormulation:
          'Peserta didik mampu menemukan ide pokok dalam teks bacaan maupun paragraf deduktif.',
        iktpFormulation:
          'Menentukan ide pokok paragraf dan mengenali istilah paragraf deduktif (ide pokok di awal paragraf) serta menyimpulkan profesi/informasi teks.',
        sourceStatus: 'Sumber ASAS & Pelengkap Kurikulum',
        sourcePages: 'Basindo Smt 1 Hal. 63 (No. 7 Polisi), Hal. 65 (C.2 Deduktif), Hal. 14 (Gagasan Pokok)',
        prerequisites: 'Mampu membaca paragraf pendek dan memahami kalimat utama.',
        coreMaterial:
          'Ide pokok adalah inti pembahasan paragraf. Jika ide pokok berada di awal paragraf disebut paragraf deduktif.',
        contextExample:
          'Paragraf tentang pengalaman Sugeng sebagai polisi yang mengamati masyarakat melanggar lampu lalu lintas.',
        understandActivity:
          'Menandai kalimat pertama dan kalimat penjelas dalam sebuah paragraf pendek.',
        applyActivity:
          'Menentukan ide pokok dan jenis paragraf (deduktif) pada latihan unit.',
        reflectActivity:
          'Menuliskan 1 kalimat inti setelah membaca bacaan pendek.',
        assessmentFormat: 'Pilihan Ganda & Benar/Salah',
        questionNumbers: 'No. 9 (PG), No. 24 (B/S)',
        successCriteria: 'Tepat menemukan ide pokok dan mengenali paragraf deduktif.',
        remedialStrategy: 'Mencari kalimat yang paling umum di awal paragraf sebelum kalimat penjelas.',
        enrichmentStrategy: 'Membuat paragraf deduktif tentang cita-cita atau profesi di sekitar sekolah.',
      },
      {
        id: '3.2.1',
        subbabNumber: '3.2',
        tpTitle: 'Menemukan Permasalahan Tokoh',
        tpFormulation:
          'Peserta didik mampu mengidentifikasi tokoh, penokohan (watak), dan permasalahan (konflik) tokoh dalam cerita.',
        iktpFormulation:
          'Membedakan tokoh utama/protagonis, penokohan (sifat rajin, sombong, baik hati), dan konflik atau permasalahan yang dialami tokoh.',
        sourceStatus: 'Sumber ASAS & Pelengkap Kurikulum',
        sourcePages: 'Basindo Smt 1 Hal. 63 (No. 2, 11), Hal. 64 (No. 13, 15), Hal. 65 (C.4–5, E.3 Kerin)',
        prerequisites: 'Mampu membaca cerita fiksi/pengalaman pendek dan mengenal sifat manusia.',
        coreMaterial:
          'Tokoh = pelaku cerita; Tokoh utama = tokoh dengan peran sentral; Protagonis = berwatak baik (misal Kerin menolong teman); Penokohan = penentuan watak tokoh; Konflik = permasalahan tokoh.',
        contextExample:
          'Kerin membantu temannya memperbaiki sepeda yang rusak (tokoh protagonis); anak berkata "Lidi sekecil ini saja, ah mudah!" (watak sombong).',
        understandActivity:
          'Menganalisis dialog tokoh untuk menyimpulkan sifat dan masalah yang dihadapi.',
        applyActivity:
          'Menjodohkan istilah unsur cerita (Tokoh, Penokohan, Konflik, Fabel) pada simulasi & soal.',
        reflectActivity:
          'Mengambil hikmah dari cara tokoh menyelesaikan masalahnya dengan baik.',
        assessmentFormat: 'Pilihan Ganda, Menjodohkan, Isian Singkat',
        questionNumbers: 'No. 10 (PG), No. 37–38 (Menjodohkan Set 3), No. 46 (Isian)',
        successCriteria: 'Membedakan tokoh, penokohan, protagonis, dan konflik dengan tepat.',
        remedialStrategy: 'Menggunakan peta tanya cerita: Siapa pelakunya? Bagaimana sifatnya? Apa masalahnya?',
        enrichmentStrategy: 'Menuliskan solusi kreatif untuk menyelesaikan konflik dalam sebuah cerita.',
      },
      {
        id: '3.3.1',
        subbabNumber: '3.3',
        tpTitle: 'Berbicara dengan Sopan',
        tpFormulation:
          'Peserta didik mampu berbicara dengan sopan dan tepat saat meminta bantuan, bertanya, maupun menelepon.',
        iktpFormulation:
          'Menggunakan kata santun (tolong, maaf, terima kasih), kata tanya yang tepat, kata depan yang benar, serta urutan berbicara melalui telepon dengan sopan.',
        sourceStatus: 'Sumber ASAS & Pelengkap Kurikulum',
        sourcePages: 'Basindo Smt 1 Hal. 60 (Teks Berbicara Melalui Telepon), Hal. 63 (No. 3, 6, 8), Hal. 66 (No. 1–3)',
        prerequisites: 'Terbiasa menyapa guru, orang tua, dan teman di lingkungan sekolah.',
        coreMaterial:
          'Etika berbicara sopan: mengucapkan salam, menyebut nama, berbicara singkat-jelas, mengucapkan terima kasih, serta penggunaan kata tanya (Kapan, Di mana, Berapa, Bagaimana) dan kata depan "kepada".',
        contextExample:
          '6 langkah menelepon yang baik (Hal. 60): tekan nomor -> salam pembuka -> perkenalkan diri -> sampaikan maksud -> terima kasih -> tutup pembicaraan.',
        understandActivity:
          'Menjelajahi Flowchart Interaktif Etika Menelepon & Bertanya Sopan.',
        applyActivity:
          'Memilih kalimat sapaan/tanya yang paling santun dan tepat sesuai situasi.',
        reflectActivity:
          'Membiasakan kata "tolong", "maaf", dan "terima kasih" setiap hari.',
        assessmentFormat: 'Pilihan Ganda & Benar/Salah',
        questionNumbers: 'No. 11 (PG), No. 25 (B/S)',
        successCriteria: 'Mampu mengurutkan langkah telepon sopan dan memilih kalimat santun.',
        remedialStrategy: 'Bermain peran singkat berdialog sopan mengikuti flowchart 6 langkah.',
        enrichmentStrategy: 'Menulis teks percakapan telepon singkat antara dua sahabat tentang tugas sekolah.',
      },
      {
        id: '3.4.1',
        subbabNumber: '3.4',
        tpTitle: 'Informasi dari Internet',
        tpFormulation:
          'Peserta didik mampu mencari dan memilah informasi dari internet secara aman dengan kata kunci yang tepat.',
        iktpFormulation:
          'Menentukan kata kunci pencarian yang sesuai serta membedakan perilaku aman dan tepercaya saat mencari informasi dari internet dengan pendampingan orang dewasa.',
        sourceStatus: 'Sumber ASAS & Pelengkap Kurikulum',
        sourcePages: 'Pelengkap Kurikulum Bab 3 (Halaman khusus Bab 3 tidak terlampir pada foto LKS; diselaraskan dengan CP/TP Bahasa Indonesia Kelas 3)',
        prerequisites: 'Mengenal perangkat digital (HP/komputer) dan mampu membaca informasi sederhana.',
        coreMaterial:
          'Langkah mencari informasi di internet dengan aman: menentukan kata kunci singkat, didampingi orang tua/guru, tidak membagikan data pribadi, dan mengecek kebenaran informasi (bukan hoaks).',
        contextExample:
          'Jika ingin mencari info tentang "cara merawat tanaman cabai", ketik kata kunci yang jelas dan baca situs edukasi bersama guru/orang tua.',
        understandActivity:
          'Menelusuri Flowchart Interaktif "Mencari Informasi Aman di Internet".',
        applyActivity:
          'Memilih kata kunci pencarian terbaik dan tindakan aman saat memakai internet.',
        reflectActivity:
          'Menyadari pentingnya pendampingan orang tua/guru saat berselancar di internet.',
        assessmentFormat: 'Pilihan Ganda & Benar/Salah',
        questionNumbers: 'No. 12 (PG), No. 26 (B/S)',
        successCriteria: 'Memilih kata kunci tepat dan aturan keamanan digital dasar.',
        remedialStrategy: 'Mengulang daftar periksa 4 aturan aman internet untuk anak SD.',
        enrichmentStrategy: 'Menyusun 3 kata kunci pencarian untuk topik profesi di sekitar kita.',
      },
    ],
  },
  {
    id: 'bab-4',
    number: 4,
    title: 'Senyum di Sekitarku',
    cpLabel: 'BAB 4 / CP: Senyum di Sekitarku',
    summary:
      'Mengemukakan dan menanggapi pendapat dengan santun, mengenal dan menilai ragam gambar ilustrasi, membedakan dan mengubah kalimat aktif serta pasif, dan memahami puisi serta ide pokok-pendukung.',
    cpCompetencies: [
      'Menanggapi pendapat teman.',
      'Menilai gambar dan warna pada ilustrasi.',
      'Memahami isi puisi.',
      'Menuliskan ide pokok, ide pendukung, dan kesimpulan.',
    ],
    subbabs: [
      {
        id: '4.1.1',
        subbabNumber: '4.1',
        tpTitle: 'Berpendapat dan Menanggapi Pendapat',
        tpFormulation:
          'Peserta didik mampu menyampaikan pendapat dan menanggapi perbedaan pendapat teman dengan sikap saling menghargai.',
        iktpFormulation:
          'Memahami arti pendapat, mempraktikkan etika mengangkat tangan sebelum berpendapat di kelas, dan bersikap saling menghargai saat berbeda pendapat.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 58 (No. 3), Hal. 60 (Menjodohkan & Isian No. 2)',
        prerequisites: 'Sudah berlatih menyampaikan gagasan pada Bab 1 dan berbicara sopan pada Bab 3.',
        coreMaterial:
          'Pendapat adalah gagasan untuk menerangkan pandangan/preferensi seseorang. Di depan umum, angkat tangan dahulu sebelum berbicara, dan saling menghargai bila berbeda pendapat.',
        contextExample:
          'Saat diskusi kelompok di kelas, Edo mengangkat tangan terlebih dahulu dan menghargai pilihan teman yang berbeda.',
        understandActivity:
          'Membedakan tanggapan yang menghargai vs tanggapan yang merendahkan teman.',
        applyActivity:
          'Menjawab simulasi situasi diskusi kelas pada Flowchart Berpendapat.',
        reflectActivity:
          'Merefleksikan sikap saat pendapat sendiri tidak dipilih oleh kelompok.',
        assessmentFormat: 'Pilihan Ganda & Menjodohkan',
        questionNumbers: 'No. 13 (PG), No. 39 (Menjodohkan Set 3)',
        successCriteria: 'Tepat menerapkan etika berpendapat dan saling menghargai.',
        remedialStrategy: 'Mempelajari kembali 3 langkah emas berpendapat di kelas.',
        enrichmentStrategy: 'Menuliskan tanggapan santun untuk pendapat teman tentang kegiatan piket.',
      },
      {
        id: '4.2.1',
        subbabNumber: '4.2',
        tpTitle: 'Menilai Ilustrasi Gambar',
        tpFormulation:
          'Peserta didik mampu mengenal ragam gambar ilustrasi serta menilai isi, ekspresi, dan warna ilustrasi.',
        iktpFormulation:
          'Mengidentifikasi jenis ilustrasi (kartun, karikatur, komik, pamflet, kover, cerita bergambar) dan menilai kesesuaian gambar dengan cerita (misal Ibu Sari menanam padi, Silvia mengelap piring).',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 58 (No. 4 Ibu Sari), Hal. 59 (B.1 Ragam Ilustrasi), Hal. 60 (C.2), Hal. 64 (B.1 Silvia)',
        prerequisites: 'Mampu mengamati gambar kegiatan pada Bab 2.',
        coreMaterial:
          'Ragam gambar ilustrasi meliputi komik, kartun, karikatur, pamflet, kover, dan cerita bergambar (bukan tabloid). Menilai ilustrasi memperhatikan objek kegiatan, ekspresi tokoh, dan kesesuaian warna.',
        contextExample:
          'Ilustrasi Silvia mengelap piring membantu ibu mencuci piring menunjukkan sikap anak yang rajin dan peduli.',
        understandActivity:
          'Mengenal perbedaan contoh kartun, karikatur, komik, kover, dan pamflet.',
        applyActivity:
          'Memeriksa pernyataan yang benar dan salah tentang sebuah gambar ilustrasi.',
        reflectActivity:
          'Mengamati warna dan ekspresi wajah pada gambar cerita favorit.',
        assessmentFormat: 'Pilihan Ganda & Benar/Salah',
        questionNumbers: 'No. 14 (PG), No. 27 (B/S)',
        successCriteria: 'Mengenal ragam ilustrasi dan menilai makna gambar dengan tepat.',
        remedialStrategy: 'Mencocokkan nama ragam ilustrasi dengan ciri khasnya.',
        enrichmentStrategy: 'Membuat ulasan singkat 2 kalimat tentang warna dan pesan kover buku bacaan.',
      },
      {
        id: '4.3.1',
        subbabNumber: '4.3',
        tpTitle: 'Kalimat Aktif dan Pasif',
        tpFormulation:
          'Peserta didik mampu membedakan kalimat aktif dan kalimat pasif serta mengubah bentuk keduanya dengan tepat.',
        iktpFormulation:
          'Mengenali kalimat aktif (subjek melakukan tindakan, lazim berawalan me-) dan kalimat pasif (subjek dikenai tindakan, lazim berawalan di-) serta mengubah kalimat pasif menjadi aktif dan sebaliknya.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 58–60, 64–66 (Soal Aktif-Pasif, Tasku dibawa oleh ayah, Pensilku dipinjam oleh Sella)',
        prerequisites: 'Menguasai Subjek, Predikat, dan Objek pada kalimat tunggal (Bab 2).',
        coreMaterial:
          'Kalimat aktif: subjek melakukan perbuatan (contoh: "Ayah membawa tasku", "Bibi menjual semangka di pasar"). Kalimat pasif: subjek dikenai perbuatan (contoh: "Tasku dibawa oleh ayah", "Tas itu digendong oleh Rahma").',
        contextExample:
          'Transformasi: "Pensilku dipinjam oleh Sella" (pasif) <-> "Sella meminjam pensilku" (aktif).',
        understandActivity:
          'Mengamati pertukaran posisi Subjek dan Objek serta perubahan awalan me- <-> di-.',
        applyActivity:
          'Menggunakan Lab Virtual Transformasi Aktif-Pasif untuk mengubah kalimat secara interaktif.',
        reflectActivity:
          'Mengecek subjek kalimat untuk memastikan apakah ia melakukan atau dikenai tindakan.',
        assessmentFormat: 'Pilihan Ganda, Menjodohkan, Isian Singkat',
        questionNumbers: 'No. 15 (PG), No. 40 (Menjodohkan Set 3), No. 47 (Isian)',
        successCriteria: 'Mampu membedakan dan mengubah kalimat aktif-pasif dengan benar.',
        remedialStrategy: 'Fokus pada penanda kata kerja: melakukan (me-) vs dikenai (di- + oleh).',
        enrichmentStrategy: 'Mengubah 3 kalimat aktif kegiatan di sekolah menjadi kalimat pasif.',
      },
      {
        id: '4.4.1',
        subbabNumber: '4.4',
        tpTitle: 'Menulis Ide Pokok dan Ide Pendukung',
        tpFormulation:
          'Peserta didik mampu memahami isi puisi, membedakan ide pokok dan ide pendukung, serta menuliskan kesimpulan sederhana.',
        iktpFormulation:
          'Menjelaskan isi dan unsur puisi (bait, rima, kosakata), membedakan kalimat penjelas/ide pendukung dari ide pokok, dan menarik kesimpulan bacaan.',
        sourceStatus: 'Sumber Lampiran',
        sourcePages: 'Basindo Smt 1 Hal. 58–60 (Puisi Senyum, Aku Ingin Menjadi Guru, D.1 Ide Pendukung), Hal. 63–66 (Guruku, Rima)',
        prerequisites: 'Sudah mengenal gagasan pokok (Bab 1) dan ide pokok teks (Bab 3).',
        coreMaterial:
          'Puisi tersusun atas bait-bait dan memiliki persamaan bunyi di akhir baris (rima). Dalam paragraf, kalimat yang menjelaskan ide pokok disebut kalimat pendukung / ide pendukung; kesimpulan merangkum inti bacaan.',
        contextExample:
          'Puisi "Senyum" (senyum yang tulus menghangatkan hati); Puisi "Guruku" (jasa guru membimbing murid); kalimat penjelas ide pokok = ide pendukung.',
        understandActivity:
          'Membaca puisi dengan ekspresi dan menandai kata kunci maknanya.',
        applyActivity:
          'Memasangkan unsur puisi (bait, rima) serta membedakan ide pokok dan pendukung.',
        reflectActivity:
          'Mengapresiasi makna puisi tentang guru dan senyum tulus di sekolah.',
        assessmentFormat: 'Pilihan Ganda, Benar/Salah, Isian Singkat',
        questionNumbers: 'No. 16 (PG), No. 28 (B/S), No. 48 (Isian)',
        successCriteria: 'Memahami isi puisi, rima, serta peran ide pendukung.',
        remedialStrategy: 'Membaca puisi baris demi baris dengan bantuan narasi suara dan glosarium.',
        enrichmentStrategy: 'Menulis 1 bait puisi 4 baris berima indah bertema sahabat atau guru.',
      },
    ],
  },
];

export const ALL_IKTP: IKTPItem[] = CURRICULUM_CHAPTERS.flatMap((bab) => bab.subbabs);

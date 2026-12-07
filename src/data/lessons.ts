import { UnitLesson } from '../types/mpi';

export const UNIT_LESSONS: Record<string, UnitLesson> = {
  '1.1.1': {
    iktpId: '1.1.1',
    apersepsi:
      'Coba lihat sekeliling ruang belajar atau kamarmu! Ada bantal di kamar, sendok di dapur, dan pot bunga di halaman. Mengapa setiap benda diletakkan di tempat yang berbeda-beda?',
    pemantik: 'Bagaimana cara mengelompokkan benda agar rumah dan kelas tetap rapi serta mudah dicari?',
    tujuan:
      'Kamu dapat mengenali gambar benda, mengelompokkannya berdasarkan tempat dan kegunaannya, serta menyebutkan benda mati yang ada di kelas.',
    prasyarat: 'Mengenal nama-nama benda di rumah, halaman, dan ruang kelas.',
    konsepInti: [
      'Benda dapat dikelompokkan berdasarkan tempat keberadaannya: kamar tidur, dapur, kamar mandi, halaman rumah, dan ruang kelas/sekolah.',
      'Setiap ruangan memiliki benda sesuai kegunaannya. Misalnya, sendok dan garpu untuk makan berada di dapur atau meja makan.',
      'Benda mati adalah benda yang tidak bernapas, tidak tumbuh, dan tidak bergerak sendiri (contoh di kelas: meja, kursi, papan tulis, penghapus, buku).',
    ],
    contohKonkret: [
      {
        judul: 'Pengelompokan Benda Berdasarkan Ruang (Sumber Hal. 15 & 34)',
        isi: 'Kamar tidur: bantal, guling, selimut. Dapur: sendok, garpu, pisau, piring. Kamar mandi: handuk, pasta gigi, sabun, sampo. Halaman rumah: pot tanaman bunga. Sekolah/kelas: papan tulis, meja, kursi, layar/monitor kelas.',
      },
      {
        judul: 'Tiga Benda Mati di Kelas (Sumber Hal. 15 Uraian 1)',
        isi: 'Meja belajar, kursi siswa, dan papan tulis termasuk benda mati karena tidak hidup dan dibuat untuk membantu kegiatan belajar.',
      },
    ],
    visualNote: {
      title: 'Peta Pengelompokan Benda di Lima Ruang',
      diagramType: 'benda_kelompok',
      caption: 'Mengelompokkan benda berdasarkan fungsi dan tempatnya membantu kita menjaga kerapian.',
    },
    miskonsepsi: [
      {
        keliru: 'Mengira semua benda di halaman adalah benda mati.',
        pelurusan:
          'Pot bunga adalah benda mati, tetapi tanaman bunga di dalamnya adalah makhluk hidup karena dapat tumbuh dan perlu disiram.',
      },
      {
        keliru: 'Meletakkan handuk atau pasta gigi di kelompok benda dapur.',
        pelurusan:
          'Handuk, sabun, sampo, dan pasta gigi digunakan untuk membersihkan badan, sehingga termasuk kelompok benda di kamar mandi.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih tempat yang paling tepat untuk setiap benda berikut!',
      items: [
        {
          label: 'Sendok, garpu, dan piring',
          jawabanBenar: 'Benda di dapur',
          pilihan: ['Benda di kamar', 'Benda di dapur', 'Benda di kamar mandi'],
          alasan: 'Sendok, garpu, dan piring digunakan untuk makan dan disiapkan di dapur.',
        },
        {
          label: 'Bantal, selimut, dan guling',
          jawabanBenar: 'Benda di kamar',
          pilihan: ['Benda di kamar', 'Benda di halaman rumah', 'Benda di dapur'],
          alasan: 'Bantal, selimut, dan guling adalah perlengkapan tidur di kamar.',
        },
        {
          label: 'Pasta gigi, sabun, dan handuk',
          jawabanBenar: 'Benda di kamar mandi',
          pilihan: ['Benda di sekolah', 'Benda di kamar mandi', 'Benda di halaman rumah'],
          alasan: 'Pasta gigi, sabun, dan handuk dipakai saat mandi dan menggosok gigi.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-111-1',
        prompt: 'Manakah kelompok benda yang semuanya biasa ditemukan di kamar tidur?',
        options: [
          'Bantal, selimut, guling',
          'Sendok, garpu, wajan',
          'Sabun, sampo, gayung',
          'Pot bunga, sekop, selang',
        ],
        correctIndex: 0,
        explanationCorrect: 'Tepat! Bantal, selimut, dan guling adalah perlengkapan tidur yang ada di kamar.',
        explanationWrong: 'Coba periksa kembali fungsi tiap benda: sendok ada di dapur, sabun di kamar mandi, pot bunga di halaman.',
        cognitive: 'C1',
      },
      {
        id: 'f-111-2',
        prompt: 'Di kelas terdapat meja, kursi, dan papan tulis. Benda-benda tersebut termasuk ....',
        options: ['Makhluk hidup', 'Benda mati', 'Tumbuhan hias', 'Benda cair'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Meja, kursi, dan papan tulis tidak bernapas dan tidak tumbuh sehingga disebut benda mati.',
        explanationWrong: 'Ingat ciri benda mati: tidak bernapas, tidak makan, dan tidak tumbuh seperti makhluk hidup.',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Setelah selesai belajar atau bermain di rumah, biasakan mengembalikan benda ke tempat semula agar tidak hilang dan mudah ditemukan kembali.',
    refleksiPertanyaan: [
      'Saya mampu mengelompokkan gambar benda sesuai tempatnya (kamar, dapur, kamar mandi, halaman, sekolah).',
      'Saya dapat menyebutkan tiga benda mati yang ada di ruang kelas saya.',
    ],
    rangkuman: [
      'Benda dikelompokkan sesuai ruang dan kegunaannya.',
      'Benda mati tidak bernapas dan tidak bertumbuh, contohnya meja, kursi, dan papan tulis.',
    ],
    remedialKonten:
      'Ingat kata kunci fungsi benda: tidur (kamar), masak/makan (dapur), mandi (kamar mandi), tanaman (halaman), belajar (sekolah).',
    pengayaanKonten:
      'Amati 5 benda di tas sekolahmu, lalu kelompokkan berdasarkan bahannya: kertas, plastik, kayu, atau kain.',
  },

  '1.2.1': {
    iktpId: '1.2.1',
    apersepsi:
      'Mengapa nama orang seperti "Lina" dan nama kota seperti "Kebumen" selalu diawali huruf besar? Dan apa bedanya tanda (?) dengan tanda (!)?',
    pemantik: 'Apa akibatnya jika sebuah kalimat ditulis tanpa huruf kapital dan tanda baca yang tepat?',
    tujuan:
      'Kamu dapat menggunakan huruf kapital dan tanda baca titik (.), koma (,), tanda tanya (?), serta tanda seru (!) secara benar.',
    prasyarat: 'Mengenal huruf besar (kapital), huruf kecil, kalimat tanya, dan kalimat perintah.',
    konsepInti: [
      'Huruf kapital dipakai pada: (1) huruf pertama awal kalimat, (2) huruf pertama nama orang (Lina, Felix, Samuel, Jingga), (3) nama tempat/jalan/kota (Jalan Madukoro, Stasiun Lawang, Yogyakarta, Palembang, Kebumen, Semarang), (4) nama gelar yang diikuti nama orang, serta (5) nama agama, kitab suci, dan Tuhan.',
      'Tanda titik (.) mengakhiri kalimat berita/pernyataan.',
      'Tanda koma (,) dipakai sebagai jeda dalam kalimat, memisahkan perincian, serta memisahkan anak kalimat dan induk kalimat.',
      'Tanda tanya (?) mengakhiri kalimat tanya (biasanya memakai kata tanya: siapa, di mana, kapan, berapa, bagaimana, apakah).',
      'Tanda seru (!) mengakhiri kalimat perintah, ajakan, atau seruan (contoh: "Nina, tolong buka pintu!", "Ayo, pulang bersamaku!").',
    ],
    contohKonkret: [
      {
        judul: 'Perbaikan Huruf Kapital (Sumber Hal. 13, 14, 63)',
        isi: 'Salah: "lina bermain petak umpet dengan felix, samuel, dan jingga." -> Benar: "Lina bermain petak umpet dengan Felix, Samuel, dan Jingga." | Salah: "aku berasal dari kebumen." -> Benar: "Aku berasal dari Kebumen."',
      },
      {
        judul: 'Penggunaan Tanda Baca Tepat (Sumber Hal. 33 & 63)',
        isi: '"Siapa yang meletakkan gunting di atas kursi?" (tanya) | "Siska, tolong ambilkan tas Ayah di meja!" (perintah/seru) | "Adik meletakkan tasnya di kamar." (berita)',
      },
    ],
    visualNote: {
      title: 'Kunci Emas Huruf Kapital & 4 Tanda Baca',
      diagramType: 'kapital_tanda_baca',
      caption: 'Awal kalimat, nama orang, dan nama tempat wajib kapital; pilih tanda baca sesuai maksud kalimat.',
    },
    miskonsepsi: [
      {
        keliru: 'Menulis kata penghubung "dan" atau seluruh nama dengan huruf besar semua ("DAN", "KEBUMEN").',
        pelurusan:
          'Cukup huruf PERTAMA setiap kata nama orang atau kota yang kapital (Felix, Kebumen). Kata tugas seperti "dan" serta "di" tetap huruf kecil di tengah kalimat.',
      },
      {
        keliru: 'Mengakhiri kalimat tanya seperti "Di manakah tempat sekolahmu" dengan tanda titik (.) atau tanda seru (!).',
        pelurusan:
          'Kalimat yang menanyakan sesuatu harus diakhiri tanda tanya (?), bukan titik atau seru.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih penulisan huruf kapital atau tanda baca yang tepat!',
      items: [
        {
          label: 'Penulisan nama & kota: "mega tetangga baruku di semarang."',
          jawabanBenar: 'Mega tetangga baruku di Semarang.',
          pilihan: [
            'mega tetangga baruku di Semarang.',
            'Mega tetangga baruku di Semarang.',
            'MEGA tetangga baruku di semarang.',
          ],
          alasan: '"Mega" (awal kalimat & nama orang) dan "Semarang" (nama kota) diawali huruf kapital.',
        },
        {
          label: 'Tanda baca yang tepat untuk kalimat "Pukul berapakah kamu pulang sekolah..."',
          jawabanBenar: 'Tanda tanya (?)',
          pilihan: ['Tanda titik (.)', 'Tanda tanya (?)', 'Tanda seru (!)'],
          alasan: 'Kata "berapakah" menandakan kalimat tanya, sehingga diakhiri tanda tanya (?).',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-121-1',
        prompt: 'Manakah kalimat yang menggunakan huruf kapital dengan benar?',
        options: [
          'gudeg yang enak cuma ada di yogyakarta.',
          'Jalan Madukoro tak jauh dari Stasiun Lawang.',
          'Namira senang dibawakan oleh-oleh dari palembang.',
          'Aku berasal dari kebumen.',
        ],
        correctIndex: 1,
        explanationCorrect: 'Benar! "Jalan Madukoro" dan "Stasiun Lawang" adalah nama tempat/jalan yang huruf awalnya ditulis kapital.',
        explanationWrong: 'Perhatikan nama kota (Yogyakarta, Palembang, Kebumen) dan awal kalimat ("Gudeg") seharusnya memakai huruf kapital.',
        cognitive: 'C2',
      },
      {
        id: 'f-121-2',
        prompt: 'Kalimat perintah "Nina, tolong buka pintu..." seharusnya diakhiri tanda baca ....',
        options: ['Titik (.)', 'Koma (,)', 'Tanya (?)', 'Seru (!)'],
        correctIndex: 3,
        explanationCorrect: 'Tepat! Kalimat perintah atau permintaan tolong yang tegas memakai tanda seru (!).',
        explanationWrong: 'Kalimat ini bukan pertanyaan (?) dan bukan sekadar berita (.), melainkan perintah/permintaan tolong sehingga memakai tanda seru (!).',
        cognitive: 'C1',
      },
    ],
    penerapanKontekstual:
      'Saat menulis nama teman, alamat rumah, atau pesan singkat di buku catatan, selalu periksa huruf kapital di awal kalimat dan tanda baca di akhir kalimat.',
    refleksiPertanyaan: [
      'Saya dapat menulis huruf kapital pada awal kalimat, nama orang, dan nama daerah/kota dengan benar.',
      'Saya dapat membedakan kapan harus memakai tanda titik (.), koma (,), tanya (?), dan seru (!).',
    ],
    rangkuman: [
      'Huruf kapital wajib untuk awal kalimat, nama orang, nama tempat/jalan, gelar yang diikuti nama, dan nama Tuhan/agama/kitab suci.',
      'Tanda titik (.) untuk berita, koma (,) untuk jeda, tanya (?) untuk pertanyaan, dan seru (!) untuk perintah/ajakan.',
    ],
    remedialKonten:
      'Gunakan rumus cepat KAPITAL: Awal Kalimat + Nama Orang + Nama Tempat. Gunakan rumus TANDA BACA: Tanya -> ?, Perintah/Ayo -> !, Berita -> .',
    pengayaanKonten:
      'Cobalah tulis 3 kalimat tentang liburanmu ke suatu kota dengan memasukkan nama teman dan satu kalimat ajakan bertanda seru (!).',
  },

  '1.3.1': {
    iktpId: '1.3.1',
    apersepsi:
      'Pernahkah kamu ingin menyampaikan ide permainan kepada teman-teman? Bagaimana cara mengatakannya agar teman senang mendengarkan?',
    pemantik: 'Apa perbedaan menyampaikan gagasan dengan sopan dibanding memotong pembicaraan teman?',
    tujuan:
      'Kamu dapat menyampaikan gagasan secara sopan dengan alasan yang jelas serta mengenal gagasan pokok dalam paragraf.',
    prasyarat: 'Terbiasa berdiskusi bersama teman atau anggota keluarga.',
    konsepInti: [
      'Cara menyampaikan gagasan yang baik (Sumber Hal. 14 B.5): (1) disampaikan dengan sopan, (2) memiliki dasar argumen/alasan yang kuat dan jelas, serta (3) tidak menyerang pribadi atau memotong pembicaraan lawan bicara.',
      'Dalam sebuah bacaan, paragraf dibentuk oleh dua unsur: gagasan pokok (gagasan utama yang menjadi dasar pengembangan paragraf) dan beberapa gagasan pendukung.',
      'Gagasan pokok lebih penting karena menjadi inti pembicaraan dalam paragraf tersebut.',
    ],
    contohKonkret: [
      {
        judul: 'Menemukan Gagasan Pokok Teks (Sumber Hal. 13–14)',
        isi: 'Pada teks "Ada sebuah pohon apel yang sangat baik. Ia memberikan buahnya pada siapa saja yang kelaparan...", gagasan pokoknya adalah "Pohon apel yang baik" (sifat pohon apel yang suka menolong).',
      },
      {
        judul: 'Contoh Menyampaikan Gagasan Sopan',
        isi: '"Teman-teman, bagaimana kalau kita bermain lompat tali setelah piket selesai supaya kelas tetap bersih?"',
      },
    ],
    visualNote: {
      title: 'Pohon Gagasan: 1 Gagasan Pokok & Ranting Pendukung',
      diagramType: 'gagasan_pohon',
      caption: 'Gagasan pokok adalah batang utama paragraf, sedangkan gagasan pendukung adalah ranting yang menjelaskannya.',
    },
    miskonsepsi: [
      {
        keliru: 'Mengira menyampaikan gagasan yang baik harus bersuara paling keras agar teman menurut.',
        pelurusan:
          'Gagasan yang baik disampaikan dengan suara jelas namun sopan dan punya alasan yang kuat, bukan berteriak atau memotong pembicaraan.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Tentukan mana sikap menyampaikan gagasan yang baik dan unsur paragraf yang tepat!',
      items: [
        {
          label: 'Saat teman belum selesai bicara, sikap yang tepat adalah ....',
          jawabanBenar: 'Mendengarkan dahulu lalu berbicara dengan sopan',
          pilihan: [
            'Langsung memotong pembicaraannya',
            'Mendengarkan dahulu lalu berbicara dengan sopan',
            'Mengejek pendapat teman',
          ],
          alasan: 'Menghargai pembicara membuat diskusi rukun dan gagasanmu juga dihargai.',
        },
        {
          label: 'Dasar pengembangan suatu paragraf disebut ....',
          jawabanBenar: 'Gagasan pokok',
          pilihan: ['Gagasan pokok', 'Kata penghubung', 'Tanda baca'],
          alasan: 'Paragraf dikembangkan dari satu gagasan pokok yang dijelaskan gagasan pendukung.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-131-1',
        prompt: 'Berikut ini cara menyampaikan gagasan yang baik kepada teman, kecuali ....',
        options: [
          'Disampaikan dengan bahasa yang sopan',
          'Memiliki alasan yang jelas dan masuk akal',
          'Menunggu giliran berbicara dengan tenang',
          'Memotong pembicaraan teman yang berbeda ide',
        ],
        correctIndex: 3,
        explanationCorrect: 'Tepat! Memotong pembicaraan bukan cara yang baik saat menyampaikan gagasan.',
        explanationWrong: 'Perhatikan kata "kecuali". Sopan, beralasan jelas, dan menunggu giliran adalah sikap yang baik.',
        cognitive: 'C2',
      },
      {
        id: 'f-131-2',
        prompt: 'Hal terpenting yang menjadi dasar pengembangan suatu paragraf disebut ....',
        options: ['Kalimat tanya', 'Gagasan pokok', 'Judul buku', 'Dialog tokoh'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Gagasan pokok adalah inti utama yang dikembangkan dalam paragraf.',
        explanationWrong: 'Ingat unsur paragraf: gagasan pokok (dasar paragraf) + gagasan pendukung (penjelas).',
        cognitive: 'C1',
      },
    ],
    penerapanKontekstual:
      'Gunakan kalimat santun disertai kata "menurutku" atau "bagaimana jika" dan berikan satu alasan sederhana setiap kali mengusulkan permainan.',
    refleksiPertanyaan: [
      'Saya berani menyampaikan gagasan dengan bahasa sopan dan alasan yang jelas.',
      'Saya dapat membedakan gagasan pokok sebagai inti paragraf dari kalimat penjelasnya.',
    ],
    rangkuman: [
      'Gagasan harus disampaikan secara sopan, tidak memotong pembicaraan, dan memiliki alasan jelas.',
      'Paragraf dibangun oleh gagasan pokok sebagai inti dan gagasan pendukung sebagai penjelas.',
    ],
    remedialKonten:
      'Ingat 3 syarat gagasan baik: Sopan + Jelas Alasannya + Tidak Memotong Pembicaraan.',
    pengayaanKonten:
      'Tuliskan 1 usulan kegiatan Jumat bersih di kelas beserta 2 alasan mengapa usulan itu bermanfaat.',
  },

  '1.4.1': {
    iktpId: '1.4.1',
    apersepsi:
      'Sebelum berolahraga atau bermain lompat tali dan petak umpet, guru selalu memberi instruksi. Mengapa kita wajib mendengarkan instruksi terlebih dahulu?',
    pemantik: 'Apa yang terjadi jika berolahraga tanpa pemanasan atau bermain tanpa menaati aturan?',
    tujuan:
      'Kamu dapat memahami dan mengikuti instruksi guru dalam permainan serta menemukan informasi penting (termasuk hitungan sederhana) dalam teks bermain.',
    prasyarat: 'Mengenal permainan anak (petak umpet, lompat tali, kelereng) dan penjumlahan-pengurangan dasar.',
    konsepInti: [
      'Mengikuti instruksi guru menjaga keselamatan dan ketertiban. Contoh: sebelum olahraga wajib melakukan pemanasan agar otot siap dan tidak mengakibatkan cedera (Sumber Hal. 15 D.1).',
      'Alat permainan lompat tali adalah tali (karet/tali panjang). Dalam petak umpet, pemain yang bersembunyi harus bersembunyi dengan tenang agar tidak mudah ditemukan penjaga.',
      'Sikap yang harus ditanamkan saat bermain dengan teman adalah rukun, jujur, sportif, dan saling berbagi (Sumber Hal. 13 & 15 D.3).',
      'Membaca teks permainan dengan teliti membantu kita menemukan informasi tempat, sikap tokoh, dan data angka (literasi-numerasi, contoh kelereng Kevin 8 dan Juwan 6).',
    ],
    contohKonkret: [
      {
        judul: 'Simulasi TKA Bermain Kelereng (Sumber Hal. 13)',
        isi: 'Pagi hari, Kevin dan Juwan bermain kelereng di halaman rumah. Kevin membawa 8 kelereng, Juwan membawa 6 kelereng. Mereka bermain gembira dan saling berbagi. Jumlah seluruh kelereng = 8 + 6 = 14. Selisih kelereng = 8 - 6 = 2.',
      },
      {
        judul: 'Instruksi Permainan Lompat Tali (Sumber Hal. 33)',
        isi: 'Sarah dan Lisa memegang ujung tali secara bergantian, teman lain melompati tali dengan irama yang tepat bersama-sama.',
      },
    ],
    visualNote: {
      title: 'Alur Mengikuti Instruksi Bermain Aman',
      diagramType: 'instruksi_urutan',
      caption: 'Dengarkan instruksi guru -> Pemanasan/persiapan alat -> Bermain rukun & sportif -> Pendinginan/merapikan alat.',
    },
    miskonsepsi: [
      {
        keliru: 'Langsung berlari kencang saat pelajaran olahraga tanpa pemanasan.',
        pelurusan:
          'Olahraga tanpa pemanasan dapat mengakibatkan cedera atau kram otot.',
      },
      {
        keliru: 'Menghitung selisih dengan menjumlahkan (8 + 6 = 14).',
        pelurusan:
          'Jumlah seluruhnya adalah penjumlahan (8 + 6 = 14), sedangkan selisih adalah pengurangan bilangan besar dikurangi kecil (8 - 6 = 2).',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Uji ketelitianmu memahami teks instruksi dan permainan!',
      items: [
        {
          label: 'Olahraga tanpa pemanasan akan mengakibatkan ....',
          jawabanBenar: 'Cedera otot',
          pilihan: ['Badan langsung juara', 'Cedera otot', 'Alat bermain rusak'],
          alasan: 'Pemanasan melemaskan otot agar terhindar dari cedera.',
        },
        {
          label: 'Kevin membawa 8 kelereng dan Juwan membawa 6 kelereng. Selisih kelereng mereka adalah ....',
          jawabanBenar: '2 kelereng',
          pilihan: ['14 kelereng', '2 kelereng', '6 kelereng'],
          alasan: 'Selisih dicari dengan mengurangkan: 8 - 6 = 2.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-141-1',
        prompt: 'Sikap utama yang harus ditanamkan saat bermain bersama teman adalah ....',
        options: ['Curang agar menang', 'Rukun dan saling berbagi', 'Mengejek yang kalah', 'Berebut alat bermain'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Bermain dengan rukun dan saling berbagi membuat suasana gembira bagi semua.',
        explanationWrong: 'Ingat nilai kerja sama dalam permainan: bermain bersama harus rukun, jujur, dan saling berbagi.',
        cognitive: 'C2',
      },
      {
        id: 'f-141-2',
        prompt: 'Alat yang digunakan dalam permainan lompat tali adalah ....',
        options: ['Bola kasti', 'Kelereng', 'Tali', 'Tongkat'],
        correctIndex: 2,
        explanationCorrect: 'Tepat! Sesuai namanya, lompat tali menggunakan tali atau untaian karet gelang.',
        explanationWrong: 'Perhatikan nama permainannya: lompat tali menggunakan tali sebagai alat utama.',
        cognitive: 'C1',
      },
    ],
    penerapanKontekstual:
      'Sebelum memulai permainan di halaman sekolah atau rumah, dengarkan aturan guru/ketua kelompok dan lakukan pemanasan secukupnya.',
    refleksiPertanyaan: [
      'Saya selalu mendengarkan instruksi guru sebelum mulai bermain atau berolahraga.',
      'Saya mampu menemukan informasi angka dan isi bacaan sederhana dengan teliti.',
    ],
    rangkuman: [
      'Pemanasan sebelum olahraga mencegah cedera.',
      'Bermain bersama harus menjaga kerukunan, kejujuran, dan sikap saling berbagi.',
      'Membaca teliti membantu menjawab soal cerita literasi maupun hitungan sederhana.',
    ],
    remedialKonten:
      'Baca teks soal dua kali: lingkari siapa tokohnya, di mana tempatnya, dan angka berapa saja yang ada.',
    pengayaanKonten:
      'Tuliskan 4 langkah instruksi cara bermain petak umpet yang aman bagi adik kelasmu.',
  },

  '2.1.1': {
    iktpId: '2.1.1',
    apersepsi:
      'Sebuah gambar bisa bercerita tanpa banyak kata! Pernahkah kamu melihat gambar anak-anak menyapu halaman atau menolong teman yang terjatuh?',
    pemantik: 'Bagaimana cara membaca maksud sebuah gambar dengan tepat?',
    tujuan:
      'Kamu dapat menjelaskan kegiatan, tokoh, tempat, serta nilai kerja sama yang digambarkan pada ilustrasi.',
    prasyarat: 'Mampu mengamati detail gambar dan menyusun kalimat sederhana.',
    konsepInti: [
      'Untuk memahami maksud gambar, ajukan 3 pertanyaan: (1) Siapa yang ada di gambar? (2) Apa kegiatan yang sedang dilakukan? (3) Di mana tempatnya dan bagaimana sikap mereka?',
      'Gambar kerja sama dan berteman baik menunjukkan perilaku terpuji: membersihkan lingkungan bersama, piket kelas, membaca buku di perpustakaan, menolong teman yang kesusahan, dan merapikan kamar tidur.',
      'Bersama teman, kita harus mendahulukan kepentingan umum/bersama, memulai pertemanan dengan senyum, berterima kasih saat diberi sesuatu, dan menghibur teman yang sedih.',
    ],
    contohKonkret: [
      {
        judul: 'Membaca Gambar Aktivitas (Sumber Hal. 28–30)',
        isi: 'Gambar anak-anak memegang sapu dan pengki di halaman -> "Mereka sedang membersihkan lingkungan bersama." | Gambar anak menolong temannya jatuh dari sepeda -> "Menolong teman yang kesusahan." | Gambar Rido dan teman-teman berjalan keluar gerbang sekolah -> "Rido dan teman-teman pulang dari sekolah."',
      },
    ],
    visualNote: {
      title: '3 Langkah Membaca Maksud Gambar (Siapa - Apa - Di Mana)',
      diagramType: 'maksud_gambar',
      caption: 'Amati ekspresi wajah, alat yang dipegang, dan latar tempat untuk memahami pesan gambar.',
    },
    miskonsepsi: [
      {
        keliru: 'Menebak maksud gambar hanya melihat satu benda tanpa memperhatikan kegiatan tokoh.',
        pelurusan:
          'Lihat seluruh aktivitas tokoh. Jika ada buku dan rak berjajar rapi, kegiatan itu membaca buku di perpustakaan, bukan bermain di halaman.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih keterangan yang paling sesuai dengan situasi gambar yang dijelaskan!',
      items: [
        {
          label: 'Terlihat anak membawa buku di dekat rak penuh buku bersama teman-teman.',
          jawabanBenar: 'Membaca buku di perpustakaan',
          pilihan: ['Membersihkan kamar tidur', 'Membaca buku di perpustakaan', 'Bermain bola di lapangan'],
          alasan: 'Rak penuh buku dan suasana tenang menunjukkan lokasi di perpustakaan.',
        },
        {
          label: 'Terlihat seorang anak membantu temannya berdiri di samping sepeda yang terjatuh.',
          jawabanBenar: 'Menolong teman yang kesusahan',
          pilihan: ['Menolong teman yang kesusahan', 'Menari bersama', 'Memasak di dapur'],
          alasan: 'Membantu teman yang jatuh adalah wujud sikap menolong sesama.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-211-1',
        prompt: 'Ghania memberimu kue. Sikapmu yang paling tepat sesuai maksud berteman baik adalah ....',
        options: ['Diam saja dan pergi', 'Mengucapkan terima kasih', 'Meminta lebih banyak', 'Menolaknya dengan marah'],
        correctIndex: 1,
        explanationCorrect: 'Tepat! Mengucapkan terima kasih saat diberi kue adalah perilaku terpuji.',
        explanationWrong: 'Ingat etika berteman (ASTS Hal. 32): menerima pemberian dengan senyum dan mengucapkan terima kasih.',
        cognitive: 'C2',
      },
      {
        id: 'f-211-2',
        prompt: 'Contoh kerja sama yang baik dilakukan di lingkungan sekolah adalah ....',
        options: [
          'Mengerjakan soal ulangan bersama-sama',
          'Melaksanakan piket membersihkan kelas',
          'Mencontek pekerjaan teman',
          'Membiarkan teman menyapu sendirian',
        ],
        correctIndex: 1,
        explanationCorrect: 'Benar! Piket kelas adalah kerja sama terpuji, sedangkan ulangan harus dikerjakan sendiri dengan jujur.',
        explanationWrong: 'Hati-hati! Ulangan tidak boleh dikerjakan bersama-sama. Kerja sama di sekolah dilakukan saat piket atau kerja bakti.',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Ketika melihat gambar di buku cerita atau poster sekolah, biasakan menceritakan kembali isi gambar itu kepada orang tua atau temanmu.',
    refleksiPertanyaan: [
      'Saya mampu menjelaskan kegiatan yang ditunjukkan oleh sebuah gambar.',
      'Saya terbiasa menolong teman, mengucapkan terima kasih, dan bekerja sama saat piket.',
    ],
    rangkuman: [
      'Memahami maksud gambar dilakukan dengan mengamati pelaku, kegiatan, alat, dan latar tempat.',
      'Kerja sama dan saling menolong membuat pertemanan menjadi rukun dan hangat.',
    ],
    remedialKonten:
      'Gunakan rumus S-A-D saat melihat gambar: Siapa orangnya? Apa yang dilakukan? Di mana tempatnya?',
    pengayaanKonten:
      'Amati satu gambar di buku paketmu, lalu tuliskan 2 kalimat cerita lengkap tentang gambar tersebut.',
  },

  '2.2.1': {
    iktpId: '2.2.1',
    apersepsi:
      'Perhatikan kalimat "Nesya menangis" dan "Rina membeli buku di toko buku". Mengapa keduanya disebut kalimat tunggal?',
    pemantik: 'Apa saja bagian penyusun kalimat tunggal agar kalimatmu lengkap dan mudah dipahami?',
    tujuan:
      'Kamu dapat mengidentifikasi Subjek (S), Predikat (P), Objek (O), dan Keterangan (K) serta menyusun kalimat tunggal yang benar.',
    prasyarat: 'Mengenal kata benda (orang/hewan/benda) dan kata kerja (kegiatan).',
    konsepInti: [
      'Kalimat tunggal adalah kalimat yang hanya terdiri atas satu subjek dan satu predikat serta menyampaikan satu informasi utuh (Sumber Hal. 28–29).',
      'Pola kalimat tunggal antara lain: S-P ("Nesya menangis"), S-P-O ("Tira memakan buah nanas"), S-P-O-K ("Mia membaca buku dongeng di kamar"), S-P-Pel, atau S-P-O-Pel.',
      'Unsur kalimat: Subjek (S) = pelaku/yang dibicarakan; Predikat (P) = kegiatan/keadaan subjek; Objek (O) = benda yang dikenai tindakan subjek; Keterangan (K) = tempat, waktu, atau cara.',
      'Kalimat yang menggabungkan dua kegiatan dengan kata hubung seperti "kemudian", "sedangkan", atau "sementara" (misal "Ayah mengantar adik ke sekolah kemudian menjemput ibu ke pasar") bukan kalimat tunggal, melainkan kalimat majemuk.',
    ],
    contohKonkret: [
      {
        judul: 'Analisis Unsur S-P-O-K (Sumber Hal. 29 & 31)',
        isi: '"Rina (S) membeli (P) buku (O) di toko buku (K)." | "Nina (S) memainkan (P) piano (O) tadi pagi (K)." | "Ayah dan Niko (S) bermain (P) gitar (O) di teras (K)."',
      },
      {
        judul: 'Membedakan Kalimat Tunggal vs Bukan Tunggal (Sumber Hal. 28 & 33)',
        isi: 'Tunggal: "Maya membuang sampah di tempat sampah." | Bukan Tunggal: "Rika membawa pisang dan Mayuka membawa apel" (ada dua subjek melakukan dua kegiatan berbeda).',
      },
    ],
    visualNote: {
      title: 'Balok Susun Kalimat Tunggal (S - P - O - K)',
      diagramType: 'spok_tunggal',
      caption: 'Kalimat tunggal cukup memiliki 1 Subjek + 1 Predikat, lalu dapat dilengkapi Objek dan Keterangan.',
    },
    miskonsepsi: [
      {
        keliru: 'Mengira kata "piano" pada "Nina memainkan piano tadi pagi" adalah Predikat (kesalahan pada LKS hal. 29).',
        pelurusan:
          'Predikatnya adalah kata kerja "memainkan", sedangkan "piano" adalah kata benda yang dikenai tindakan, sehingga berperan sebagai OBJEK.',
      },
      {
        keliru: 'Mengira kalimat yang panjang selalu bukan kalimat tunggal.',
        pelurusan:
          'Kalimat tunggal bisa panjang jika memiliki Keterangan tempat dan waktu, asalkan tetap hanya ada satu Subjek dan satu Predikat.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Tentukan peran kata atau pilih yang termasuk kalimat tunggal!',
      items: [
        {
          label: 'Pada kalimat "Gea membantu kakak di halaman", kata "Gea" berperan sebagai ....',
          jawabanBenar: 'Subjek',
          pilihan: ['Subjek', 'Predikat', 'Objek'],
          alasan: 'Gea adalah pelaku yang melakukan kegiatan membantu.',
        },
        {
          label: 'Pada kalimat "Lia suka makan jajanan pasar", kata "jajanan pasar" berperan sebagai ....',
          jawabanBenar: 'Objek',
          pilihan: ['Subjek', 'Predikat', 'Objek'],
          alasan: 'Jajanan pasar adalah benda yang dikenai kegiatan makan oleh subjek Lia.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-221-1',
        prompt: 'Manakah yang merupakan contoh kalimat tunggal?',
        options: [
          'Rika membawa pisang dan Mayuka membawa apel.',
          'Rina membeli buku di toko buku.',
          'Lisa memegang ujung tali sementara Sarah melompati tali.',
          'Ayah mengantar adik ke sekolah kemudian menjemput ibu.',
        ],
        correctIndex: 1,
        explanationCorrect: 'Benar! "Rina membeli buku di toko buku" hanya punya satu S (Rina) dan satu P (membeli).',
        explanationWrong: 'Perhatikan kata hubung "dan" (antar dua kegiatan), "sementara", dan "kemudian". Itu menandakan lebih dari satu klausa (bukan kalimat tunggal).',
        cognitive: 'C2',
      },
      {
        id: 'f-221-2',
        prompt: 'Susunlah kata acak berikut menjadi kalimat tunggal yang padu: "gitar - bermain - di teras - Ayah dan Niko".',
        options: [
          'Bermain gitar di teras Ayah dan Niko.',
          'Ayah dan Niko bermain gitar di teras.',
          'Di teras gitar bermain Ayah dan Niko.',
          'Gitar di teras bermain Ayah dan Niko.',
        ],
        correctIndex: 1,
        explanationCorrect: 'Tepat! Pola S-P-O-K yang runtut adalah Ayah dan Niko (S) + bermain (P) + gitar (O) + di teras (K).',
        explanationWrong: 'Mulailah dengan Subjek/pelaku (Ayah dan Niko), diikuti kegiatan (bermain), objek (gitar), dan tempat (di teras).',
        cognitive: 'C3',
      },
    ],
    penerapanKontekstual:
      'Gunakan Lab Virtual S-P-O-K di menu Lab & Game untuk mencoba merakit kalimat tunggalmu sendiri.',
    refleksiPertanyaan: [
      'Saya mampu membedakan kalimat tunggal dengan kalimat yang memiliki dua kegiatan.',
      'Saya dapat menentukan Subjek, Predikat, Objek, dan Keterangan dalam kalimat tunggal.',
    ],
    rangkuman: [
      'Kalimat tunggal berisi satu informasi dengan satu S dan satu P.',
      'Subjek = pelaku, Predikat = kegiatan, Objek = sasaran benda, Keterangan = tempat/waktu.',
    ],
    remedialKonten:
      'Tanyakan pada kalimat: Siapa pelakunya? (S) + Sedang apa? (P) + Apa yang dikerjakan? (O) + Di mana/kapan? (K).',
    pengayaanKonten:
      'Tulislah 2 kalimat tunggal berpola S-P-O-K tentang kegiatan keluargamu di sore hari.',
  },

  '2.3.1': {
    iktpId: '2.3.1',
    apersepsi:
      'Apakah di dunia nyata ada kura-kura yang mengajak kelinci lomba lari sambil berbicara seperti manusia? Mengapa cerita itu tetap seru dibaca?',
    pemantik: 'Bagaimana cara membedakan kalimat fakta yang nyata dengan kalimat fiksi yang berupa khayalan?',
    tujuan:
      'Kamu dapat membedakan pernyataan fakta yang benar-benar terjadi dan dapat dibuktikan dengan pernyataan fiksi atau khayalan dalam cerita.',
    prasyarat: 'Sudah pernah membaca dongeng/fabel dan informasi alam sederhana.',
    konsepInti: [
      'Fakta adalah hal, keadaan, atau peristiwa yang bersifat nyata, benar-benar terjadi, bisa dibuktikan keberadaannya, dan bisa dicek kebenarannya (Sumber Hal. 28 & 34).',
      'Fiksi adalah cerita rekaan atau khayalan penulis yang tidak benar-benar terjadi di dunia nyata, misalnya dongeng, mite, dan fabel.',
      'Fabel adalah cerita atau dongeng yang pelakunya binatang yang dapat berbicara atau bertingkah seperti manusia (contoh: Kelinci dan Kura-Kura, Ibu Ayam menyuruh anaknya mengunci pintu, Ki Maulaya dan harimau).',
    ],
    contohKonkret: [
      {
        judul: 'Fakta vs Fiksi pada Teks "Kelinci dan Kura-Kura" (Sumber TKA Hal. 27)',
        isi: 'Fakta: "Kelinci adalah hewan mamalia yang memakan tumbuhan." | Fakta: "Kura-kura memiliki cangkang keras dan berjalan lambat." | Fiksi: "Kelinci berkata, Aku pasti menang karena aku cepat!" (karena di dunia nyata kelinci tidak berbicara bahasa manusia).',
      },
      {
        judul: 'Contoh Kalimat Fakta Lainnya (Sumber Hal. 30)',
        isi: '"Kambing sedang makan rumput." dan "Daun pohon berwarna hijau." adalah fakta karena nyata dan dapat diamati langsung.',
      },
    ],
    visualNote: {
      title: 'Timbangan Uji Fakta vs Fiksi',
      diagramType: 'fakta_fiksi',
      caption: 'Uji dengan pertanyaan: Apakah nyata dan bisa dibuktikan di dunia nyata? Jika ya = Fakta; jika rekaan/hewan bicara = Fiksi.',
    },
    miskonsepsi: [
      {
        keliru: 'Mengira semua kalimat yang ada di dalam buku dongeng pasti fiksi (kesalahan pada pengisian TKA hal. 27 jika tidak cermat).',
        pelurusan:
          'Di dalam teks fabel bisa saja terselip kalimat fakta ilmiah, misalnya "Kelinci adalah hewan mamalia yang memakan tumbuhan" dan "Kura-kura memiliki cangkang keras". Periksa isi setiap kalimatnya!',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Kelompokkan kalimat berikut sebagai Fakta atau Fiksi!',
      items: [
        {
          label: 'Burung dara pergi menemui merpati di rumahnya untuk mengundang pesta.',
          jawabanBenar: 'Fiksi',
          pilihan: ['Fakta', 'Fiksi'],
          alasan: 'Burung mengundang pesta di rumah adalah khayalan tokoh fabel (fiksi).',
        },
        {
          label: 'Kambing adalah hewan pemakan tumbuhan atau rumput.',
          jawabanBenar: 'Fakta',
          pilihan: ['Fakta', 'Fiksi'],
          alasan: 'Kenyataan bahwa kambing makan rumput benar adanya dan dapat dibuktikan.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-231-1',
        prompt: 'Manakah ciri pernyataan yang termasuk FAKTA?',
        options: [
          'Berupa cerita rekaan penulis',
          'Hewan dapat bercakap-cakap dengan manusia',
          'Bersifat nyata dan dapat dibuktikan kebenarannya',
          'Berasal dari khayalan semata',
        ],
        correctIndex: 2,
        explanationCorrect: 'Tepat! Fakta selalu bersifat nyata, ada buktinya, dan dapat dicek kebenarannya.',
        explanationWrong: 'Cerita rekaan, khayalan, dan hewan berbicara merupakan ciri cerita fiksi.',
        cognitive: 'C1',
      },
      {
        id: 'f-231-2',
        prompt: 'Cerita atau dongeng yang pelakunya binatang bertingkah seperti manusia disebut ....',
        options: ['Berita faktual', 'Fabel', 'Pengumuman', 'Kamus'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Fabel adalah dongeng tentang binatang yang berperilaku seperti manusia.',
        explanationWrong: 'Ingat istilah di Hal. 65 D.1: dongeng yang tokohnya binatang disebut fabel.',
        cognitive: 'C1',
      },
    ],
    penerapanKontekstual:
      'Saat membaca berita atau melihat informasi di buku, biasakan memeriksa apakah hal itu fakta nyata atau cerita rekaan.',
    refleksiPertanyaan: [
      'Saya dapat menjelaskan perbedaan fakta dan fiksi dengan bahasa sendiri.',
      'Saya mampu memilih kalimat fakta dan kalimat fiksi di dalam sebuah teks cerita.',
    ],
    rangkuman: [
      'Fakta = nyata, terjadi sungguhan, bisa dibuktikan dan dicek.',
      'Fiksi = khayalan atau rekaan, seperti dongeng dan fabel.',
    ],
    remedialKonten:
      'Tanyakan: "Apakah hal ini benar-benar ada di dunia nyata?" Jika YA = Fakta. Jika khayalan (hewan berbicara/sihir) = Fiksi.',
    pengayaanKonten:
      'Tulislah 1 kalimat fakta tentang kucing dan 1 kalimat fiksi tentang kucing.',
  },

  '2.4.1': {
    iktpId: '2.4.1',
    apersepsi:
      'Kamu pasti punya pengalaman seru saat berlibur atau bermain bersama kawan! Agar ceritamu enak dibaca, bagian mana yang harus ditulis paling awal?',
    pemantik: 'Bagaimana susunan cerita yang lengkap dari awal sampai akhir?',
    tujuan:
      'Kamu dapat memahami arti pengalaman serta menyusun cerita dengan bagian awal, tengah, dan akhir secara runtut.',
    prasyarat: 'Mampu menulis kalimat tunggal dengan huruf kapital dan tanda titik.',
    konsepInti: [
      'Pengalaman adalah hal-hal yang pernah kita alami dalam kehidupan sehari-hari (Sumber Hal. 65 E.1).',
      'Cerita yang baik tersusun atas tiga bagian utama: (1) Bagian Awal (pengenalan tokoh, waktu, dan tempat), (2) Bagian Tengah (kejadian utama atau permasalahan yang terjadi), dan (3) Bagian Akhir (penyelesaian masalah, perasaan, atau kesan penutup).',
      'Gunakan kata hubung urutan waktu seperti "mula-mula", "kemudian", dan "akhirnya" agar cerita mengalir padu.',
    ],
    contohKonkret: [
      {
        judul: 'Kerangka Cerita Bermain Lompat Tali (Sumber Hal. 33)',
        isi: 'Awal: Di taman yang cerah, Sarah dan Lisa membawa tali panjang. | Tengah: Teman-teman lain bergabung membentuk tim dan melompati tali semakin cepat dengan seru. | Akhir: Saat matahari tenggelam, semua merasa senang dan puas.',
      },
    ],
    visualNote: {
      title: 'Jalur 3 Bagian Cerita: Awal - Tengah - Akhir',
      diagramType: 'alur_cerita',
      caption: 'Cerita yang runtut selalu dimulai pengenalan (awal), peristiwa seru (tengah), dan penutup (akhir).',
    },
    miskonsepsi: [
      {
        keliru: 'Langsung menceritakan akhir cerita terlebih dahulu tanpa mengenalkan siapa tokoh dan di mana kejadiannya.',
        pelurusan:
          'Pembaca akan bingung jika tokoh belum dikenalkan. Selalu awali dengan siapa, kapan, dan di mana peristiwa terjadi.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Tentukan bagian cerita (Awal, Tengah, atau Akhir) dari kalimat berikut!',
      items: [
        {
          label: '"Liburan sekolah kemarin, aku dan keluarga pergi ke rumah nenek di desa."',
          jawabanBenar: 'Bagian Awal',
          pilihan: ['Bagian Awal', 'Bagian Tengah', 'Bagian Akhir'],
          alasan: 'Kalimat ini mengenalkan waktu, tokoh, dan tempat kejadian.',
        },
        {
          label: '"Sore harinya kami pulang dengan hati gembira dan membawa oleh-oleh buah mangga."',
          jawabanBenar: 'Bagian Akhir',
          pilihan: ['Bagian Awal', 'Bagian Tengah', 'Bagian Akhir'],
          alasan: 'Kalimat ini menutup cerita dengan kesan senang saat pulang.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-241-1',
        prompt: 'Hal-hal yang pernah kita alami dalam kehidupan disebut ....',
        options: ['Fabel', 'Pengalaman', 'Ilustrasi', 'Rima'],
        correctIndex: 1,
        explanationCorrect: 'Tepat! Pengalaman adalah peristiwa atau hal-hal yang pernah kita alami sendiri.',
        explanationWrong: 'Ingat soal ASAS Hal. 65 E.1: hal-hal yang pernah kita alami disebut pengalaman.',
        cognitive: 'C1',
      },
      {
        id: 'f-241-2',
        prompt: 'Bagian cerita yang berisi kejadian utama atau peristiwa seru yang dialami tokoh adalah bagian ....',
        options: ['Judul', 'Awal', 'Tengah', 'Daftar isi'],
        correctIndex: 2,
        explanationCorrect: 'Benar! Bagian awal mengenalkan tokoh/latar, bagian tengah memuat kejadian utama, dan akhir memuat penutup.',
        explanationWrong: 'Susunan alur cerita ada tiga: Awal (pengenalan), Tengah (peristiwa utama), Akhir (penutup).',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Catat pengalaman berkesanmu di akhir pekan dalam 3 paragraf pendek: awal, tengah, dan akhir.',
    refleksiPertanyaan: [
      'Saya dapat membedakan bagian awal, tengah, dan akhir dalam sebuah cerita.',
      'Saya mampu menulis cerita pengalaman pribadi secara runtut.',
    ],
    rangkuman: [
      'Pengalaman adalah hal-hal yang pernah kita alami.',
      'Cerita tersusun runtut dari bagian Awal (pengenalan), Tengah (peristiwa utama), hingga Akhir (penyelesaian/kesan).',
    ],
    remedialKonten:
      'Gunakan 3 kalimat pemandu: "Pada hari... saya pergi ke... (Awal). Di sana saya... (Tengah). Akhirnya saya merasa... (Akhir)."',
    pengayaanKonten:
      'Tukar cerita pengalamanmu dengan teman sebangku lalu beri tanda bagian Awal, Tengah, dan Akhir pada ceritanya.',
  },

  '3.1.1': {
    iktpId: '3.1.1',
    apersepsi:
      'Saat membaca paragraf panjang, bagaimana cara mengetahui hal utama yang sedang dibicarakan dalam paragraf tersebut?',
    pemantik: 'Apa sebutan untuk paragraf yang ide pokoknya berada di awal paragraf?',
    tujuan:
      'Kamu dapat menemukan ide pokok dan informasi penting dalam teks, termasuk mengenali paragraf deduktif.',
    prasyarat: 'Mampu membaca paragraf pendek dan mengenali kalimat utama.',
    konsepInti: [
      'Ide pokok adalah gagasan utama yang menjadi inti pembahasan suatu paragraf.',
      'Paragraf yang ide pokoknya terletak di awal paragraf disebut paragraf deduktif (Sumber Hal. 65 C.2).',
      'Dari teks bacaan, kita juga bisa menyimpulkan profesi atau peristiwa yang diceritakan (contoh: polisi mengamati pelanggaran lampu lalu lintas; nelayan mencari ikan di laut; masinis mengemudikan kereta api; sopir mengemudikan taksi).',
    ],
    contohKonkret: [
      {
        judul: 'Menemukan Informasi Profesi dalam Cerita (Sumber Hal. 63 No. 7)',
        isi: 'Sugeng adalah seorang polisi. Pengalaman yang paling tepat diceritakan Sugeng adalah "Saya mengetahui masyarakat sering melanggar lampu lalu lintas" (karena sesuai tugas polisi lalu lintas, bukan mencari ikan di laut atau menanam di ladang).',
      },
      {
        judul: 'Paragraf Deduktif (Sumber Hal. 65 C.2)',
        isi: 'Jika kalimat pertama menyatakan inti topik (misal: "Telepon memudahkan kita dalam berkomunikasi") dan kalimat berikutnya memberi contoh, itu disebut paragraf deduktif.',
      },
    ],
    visualNote: {
      title: 'Posisi Ide Pokok pada Paragraf Deduktif',
      diagramType: 'ide_pokok_deduktif',
      caption: 'Pada paragraf deduktif, Kalimat 1 menjadi payung ide pokok, sedangkan Kalimat 2, 3, dst. menjelaskan.',
    },
    miskonsepsi: [
      {
        keliru: 'Memilih kalimat contoh yang hanya menyebut satu rincian kecil sebagai ide pokok.',
        pelurusan:
          'Ide pokok harus mencakup keseluruhan isi paragraf, bukan sekadar satu contoh sempit.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih ide pokok atau informasi yang paling tepat!',
      items: [
        {
          label: 'Paragraf yang ide pokoknya terletak di awal paragraf disebut ....',
          jawabanBenar: 'Deduktif',
          pilihan: ['Deduktif', 'Fabel', 'Protagonis'],
          alasan: 'Deduktif = ide pokok di awal (Ingat: De = Depan).',
        },
        {
          label: 'Jika Pak Budi bekerja sebagai masinis, tempat ia bertugas menggerakkan kereta api berangkat dari ....',
          jawabanBenar: 'Stasiun',
          pilihan: ['Bandara', 'Stasiun', 'Pelabuhan'],
          alasan: 'Kereta api berhenti dan berangkat di stasiun.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-311-1',
        prompt: 'Paragraf yang ide pokoknya berada di awal paragraf disebut paragraf ....',
        options: ['Protagonis', 'Deduktif', 'Fiksi', 'Puisi'],
        correctIndex: 1,
        explanationCorrect: 'Tepat! Paragraf deduktif menempatkan ide pokok pada awal paragraf.',
        explanationWrong: 'Ingat jembatan keledai: DEduktif -> ide pokok ada di DEpan (awal paragraf).',
        cognitive: 'C1',
      },
      {
        id: 'f-311-2',
        prompt: 'Ibu Lani telah berjualan sayur di pasar sejak 10 tahun lalu. Pekerjaan Ibu Lani adalah ....',
        options: ['Petani', 'Pedagang', 'Guru', 'Masinis'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Orang yang berjualan barang di pasar disebut pedagang.',
        explanationWrong: 'Petani menanam di sawah/ladang, sedangkan orang yang berjualan di pasar adalah pedagang.',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Setiap membaca satu paragraf buku pengetahuan, berhentilah sebentar dan tanyakan: "Paragraf ini sedang membicarakan tentang apa?"',
    refleksiPertanyaan: [
      'Saya dapat menemukan kalimat inti yang berisi ide pokok paragraf.',
      'Saya ingat bahwa ide pokok di awal paragraf disebut paragraf deduktif.',
    ],
    rangkuman: [
      'Ide pokok adalah inti pembahasan paragraf.',
      'Paragraf deduktif memiliki ide pokok di awal paragraf.',
    ],
    remedialKonten:
      'Baca kalimat pertama dan kalimat terakhir paragraf, lalu cari kalimat yang paling merangkum seluruh isi.',
    pengayaanKonten:
      'Buatlah 1 paragraf deduktif pendek tentang cita-citamu beserta 2 kalimat penjelasnya.',
  },

  '3.2.1': {
    iktpId: '3.2.1',
    apersepsi:
      'Dalam setiap cerita seru, pasti ada tokoh yang baik, ada yang kurang baik, dan ada masalah yang harus dihadapi tokoh. Pernahkah kamu menemukan masalah tokoh saat membaca cerita?',
    pemantik: 'Apa bedanya tokoh, penokohan, dan konflik dalam sebuah cerita?',
    tujuan:
      'Kamu dapat mengenali tokoh utama, tokoh protagonis, penokohan (watak/sifat tokoh), dan konflik (permasalahan tokoh) dalam cerita.',
    prasyarat: 'Pernah membaca cerita anak atau fabel.',
    konsepInti: [
      'Tokoh adalah pelaku atau orang/hewan yang terlibat dalam cerita (Sumber Hal. 65 C.4).',
      'Tokoh utama adalah tokoh yang memiliki peran sentral (paling banyak diceritakan) dalam suatu cerita (Sumber Hal. 64 No. 13).',
      'Tokoh protagonis adalah tokoh berwatak baik dan suka menolong (misal Kerin membantu temannya memperbaiki sepeda yang rusak — Hal. 65 E.3).',
      'Penokohan adalah penentuan watak atau sifat tokoh dalam cerita, misalnya rajin, sombong, baik hati, atau peduli.',
      'Konflik adalah permasalahan atau kesulitan yang dialami oleh tokoh dalam cerita (Sumber Hal. 64 No. 15).',
    ],
    contohKonkret: [
      {
        judul: 'Menyimpulkan Watak Tokoh dari Tindakan & Ucapan (Sumber Hal. 63 No. 2 & 11)',
        isi: '"Rudi selalu mengerjakan PR yang diberikan oleh guru" -> Rudi bersifat RAJIN. | "Lidi sekecil ini saja, ah itu pasti mudah! Pakai satu tangan saja bisa!" -> Anak itu bersifat SOMBONG.',
      },
      {
        judul: 'Tokoh Protagonis (Sumber Hal. 65 E.3)',
        isi: 'Kerin membantu temannya yang kesulitan memperbaiki sepedanya yang rusak. Kerin adalah tokoh PROTAGONIS karena berwatak baik hati dan suka menolong.',
      },
    ],
    visualNote: {
      title: 'Segitiga Unsur Cerita: Tokoh - Penokohan - Konflik',
      diagramType: 'konflik_tokoh',
      caption: 'Tokoh = pelakunya, Penokohan = sifat/wataknya, Konflik = masalah yang dihadapi.',
    },
    miskonsepsi: [
      {
        keliru: 'Tertukar antara arti "Tokoh" dan "Penokohan".',
        pelurusan:
          'Tokoh = orang/pelakunya (siapa namanya), sedangkan Penokohan = penggambaran watak/sifatnya (rajin, jujur, sombong).',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Cocokkan kutipan cerita dengan istilah unsur cerita yang tepat!',
      items: [
        {
          label: 'Permasalahan yang dialami tokoh dalam suatu cerita disebut ....',
          jawabanBenar: 'Konflik',
          pilihan: ['Konflik', 'Penokohan', 'Komik'],
          alasan: 'Masalah atau pertentangan yang dialami tokoh disebut konflik.',
        },
        {
          label: 'Penentuan watak atau sifat tokoh dalam cerita disebut ....',
          jawabanBenar: 'Penokohan',
          pilihan: ['Tokoh utama', 'Penokohan', 'Konflik'],
          alasan: 'Penokohan berarti cara menggambarkan sifat/watak tokoh.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-321-1',
        prompt: 'Tokoh yang memiliki peran sentral atau paling penting dalam cerita disebut ....',
        options: ['Tokoh figuran', 'Tokoh utama', 'Penokohan', 'Konflik'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Tokoh yang memegang peran sentral dan paling sering muncul disebut tokoh utama.',
        explanationWrong: 'Peran sentral berarti tokoh pusat/utama dalam cerita tersebut.',
        cognitive: 'C1',
      },
      {
        id: 'f-321-2',
        prompt: '"Lidi sekecil ini saja, ah itu pasti mudah!" Ucapan anak itu menunjukkan sifat ....',
        options: ['Sombong', 'Pemalu', 'Dermawan', 'Peduli'],
        correctIndex: 0,
        explanationCorrect: 'Tepat! Menganggap remeh sesuatu dan membanggakan diri adalah sifat sombong.',
        explanationWrong: 'Perhatikan ucapannya yang merasa paling hebat dan meremehkan tantangan — itu ciri sifat sombong.',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Teladani sifat tokoh protagonis yang rajin, jujur, dan suka menolong, serta hindari sifat sombong seperti dalam cerita lidi.',
    refleksiPertanyaan: [
      'Saya dapat membedakan tokoh, penokohan, tokoh utama, dan konflik.',
      'Saya dapat menebak watak tokoh dari perilaku dan ucapannya dalam cerita.',
    ],
    rangkuman: [
      'Tokoh = pelaku cerita; Tokoh utama = peran sentral.',
      'Protagonis = tokoh berwatak baik; Penokohan = penentuan sifat tokoh; Konflik = permasalahan tokoh.',
    ],
    remedialKonten:
      'Ingat 3 kata kunci: Tokoh (Siapa), Penokohan (Sifatnya apa), Konflik (Masalahnya apa).',
    pengayaanKonten:
      'Tuliskan 1 masalah yang pernah dialami tokoh dalam dongeng favoritmu dan bagaimana cara menyelesaikannya.',
  },

  '3.3.1': {
    iktpId: '3.3.1',
    apersepsi:
      'Bagaimana cara kamu berbicara saat bertanya kepada guru, meminta bantuan teman, atau menelepon kakek di rumah?',
    pemantik: 'Apa saja langkah berbicara melalui telepon yang baik dan sopan?',
    tujuan:
      'Kamu dapat berbicara dengan sopan, menyusun kalimat tanya dengan kata tanya dan kata depan yang tepat, serta mempraktikkan etika menelepon yang baik.',
    prasyarat: 'Mengenal kata sapaan sopan (salam, tolong, maaf, terima kasih).',
    konsepInti: [
      'Berbicara sopan menggunakan kata "tolong" saat meminta bantuan, "maaf" saat bersalah, dan "terima kasih" setelah dibantu.',
      'Saat bertanya, gunakan kata tanya sesuai maksudnya: Kapan (waktu), Di mana (tempat), Siapa (orang), Berapa (jumlah), Bagaimana (cara/keadaan).',
      'Gunakan kata depan yang tepat, misalnya: "Kita harus hormat kepada orang tua" (bukan "dari" atau "daripada" — Sumber Hal. 63 No. 8).',
      '6 Langkah menelepon yang baik (Sumber Hal. 60): (1) Menekan nomor telepon tujuan, (2) Mengucapkan salam atau kata pembuka, (3) Memperkenalkan diri, (4) Menyampaikan maksud secara singkat dan jelas, (5) Mengucapkan terima kasih, (6) Menutup pembicaraan.',
    ],
    contohKonkret: [
      {
        judul: 'Memilih Kalimat Tanya yang Tepat (Sumber Hal. 63 No. 3)',
        isi: 'Jawaban: "Bibi tiba di Semarang pagi hari." -> Karena menjelaskan WAKTU (pagi hari), kalimat tanya yang tepat adalah: "Kapan Bibi tiba di Semarang?"',
      },
      {
        judul: 'Cara Menelepon yang Sopan (Sumber Hal. 60 & 66)',
        isi: '"Halo, selamat sore, Bu. Saya Rina, teman sekolah Sella. Saya ingin menanyakan tugas Bahasa Indonesia hari ini. Terima kasih, Bu. Selamat sore."',
      },
    ],
    visualNote: {
      title: 'Flowchart 6 Langkah Menelepon yang Baik & Sopan',
      diagramType: 'telepon_sopan',
      caption: 'Mulai dengan salam dan perkenalkan diri sebelum menyampaikan maksud, lalu akhiri dengan terima kasih.',
    },
    miskonsepsi: [
      {
        keliru: 'Menggunakan kata depan "dari" pada kalimat "Kita harus hormat ... orang tua".',
        pelurusan:
          'Untuk menyatakan sikap hormat yang ditujukan pada seseorang, kata depan yang tepat adalah "kepada" -> "Kita harus hormat kepada orang tua."',
      },
      {
        keliru: 'Langsung menanyakan tujuan saat telepon diangkat tanpa salam dan menyebut nama.',
        pelurusan:
          'Selalu ucapkan salam pembuka dan perkenalkan diri terlebih dahulu agar penerima telepon tahu siapa yang berbicara.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih kata tanya atau kalimat sopan yang paling tepat!',
      items: [
        {
          label: 'Jawaban: "Kakak belajar di ruang tamu." Pertanyaan yang tepat adalah ....',
          jawabanBenar: 'Di mana kakak belajar?',
          pilihan: ['Kapan kakak belajar?', 'Di mana kakak belajar?', 'Berapa kakak belajar?'],
          alasan: '"di ruang tamu" menunjukkan tempat, sehingga kata tanyanya adalah "Di mana".',
        },
        {
          label: 'Kita harus hormat .... orang tua.',
          jawabanBenar: 'kepada',
          pilihan: ['dari', 'kepada', 'daripada'],
          alasan: 'Sikap hormat ditujukan kepada orang tua.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-331-1',
        prompt: 'Setelah mengucapkan salam pembuka saat menelepon orang lain, langkah berikutnya adalah ....',
        options: [
          'Langsung menutup telepon',
          'Memperkenalkan diri',
          'Berbicara sangat keras',
          'Menanyakan hal tidak penting',
        ],
        correctIndex: 1,
        explanationCorrect: 'Benar! Urutan yang baik: tekan nomor -> salam -> perkenalkan diri -> maksud -> terima kasih -> tutup.',
        explanationWrong: 'Penerima telepon perlu tahu siapa yang menelepon, jadi setelah salam kita harus memperkenalkan diri.',
        cognitive: 'C2',
      },
      {
        id: 'f-331-2',
        prompt: '"Bibi tiba di Semarang pagi hari." Pertanyaan yang tepat untuk jawaban tersebut adalah ....',
        options: [
          'Di mana Bibi tiba di Semarang?',
          'Kapan Bibi tiba di Semarang?',
          'Bagaimana Bibi tiba di Semarang?',
          'Siapa yang tiba di Semarang?',
        ],
        correctIndex: 1,
        explanationCorrect: 'Tepat! "Pagi hari" menyatakan waktu, maka kata tanya yang sesuai adalah "Kapan".',
        explanationWrong: 'Lihat keterangan yang ditanyakan: "pagi hari" adalah keterangan waktu, jadi gunakan kata tanya Kapan.',
        cognitive: 'C3',
      },
    ],
    penerapanKontekstual:
      'Praktikkan 6 langkah menelepon sopan saat menghubungi teman untuk bertanya tugas sekolah.',
    refleksiPertanyaan: [
      'Saya selalu mengucapkan salam, memperkenalkan diri, dan terima kasih saat berbicara atau menelepon.',
      'Saya dapat memilih kata tanya (Kapan, Di mana, Berapa, Bagaimana) sesuai jawaban yang ada.',
    ],
    rangkuman: [
      'Berbicara sopan selalu diawali salam, menggunakan kata tolong/terima kasih, dan singkat-jelas.',
      'Kata tanya: Kapan (waktu), Di mana (tempat), Berapa (jumlah), Bagaimana (cara).',
    ],
    remedialKonten:
      'Cocokkan jawaban: Tempat -> Di mana; Waktu -> Kapan; Jumlah -> Berapa; Orang -> Siapa.',
    pengayaanKonten:
      'Coba buat percakapan telepon singkat 4 kalimat antara kamu dan temanmu untuk meminjam buku cerita.',
  },

  '3.4.1': {
    iktpId: '3.4.1',
    apersepsi:
      'Saat ingin tahu cara merawat tanaman atau mencari arti kata baru di internet, apa yang perlu kita ketikkan dan siapa yang harus mendampingi kita?',
    pemantik: 'Bagaimana cara mencari informasi di internet dengan aman dan tidak tertipu berita bohong?',
    tujuan:
      'Kamu dapat menentukan kata kunci pencarian yang tepat serta menerapkan aturan aman mencari informasi dari internet bersama guru atau orang tua.',
    prasyarat: 'Mampu membaca informasi singkat dan memahami aturan keselamatan dasar.',
    konsepInti: [
      'Catatan Sumber: Materi ini melengkapi struktur Kurikulum Fase B Bab 3 karena halaman LKS Bab 3 tidak termasuk dalam 18 foto lampiran.',
      'Internet menyimpan banyak informasi belajar, tetapi anak kelas 3 SD harus menggunakannya dengan pendampingan guru atau orang tua.',
      'Untuk mencari informasi, tentukan KATA KUNCI yang singkat dan jelas (contoh: "cara merawat tanaman cabai" atau "arti kata nahkoda").',
      'Aturan aman berinternet: (1) Minta izin & dampingan orang tua/guru, (2) Pilih situs edukasi resmi atau kamus anak, (3) Jangan membagikan nama lengkap, alamat, atau foto pribadi kepada orang asing, (4) Periksa kebenaran informasi (bedakan fakta dengan berita bohong/hoaks).',
    ],
    contohKonkret: [
      {
        judul: 'Memilih Kata Kunci yang Tepat (Pelengkap Kurikulum)',
        isi: 'Jika ingin mencari tahu fungsi pompa air untuk sawah, ketik kata kunci singkat "cara kerja pompa air sawah" — bukan mengetik cerita satu paragraf penuh.',
      },
      {
        judul: 'Contoh Tindakan Aman',
        isi: 'Ketika muncul jendela iklan berhadiah yang meminta nomor HP orang tua, segera tutup dan laporkan kepada orang tua atau guru.',
      },
    ],
    visualNote: {
      title: 'Alur Aman Mencari Informasi di Internet',
      diagramType: 'info_internet',
      caption: 'Izin orang tua/guru -> Ketik kata kunci tepat -> Pilih sumber tepercaya -> Catat informasi penting.',
    },
    miskonsepsi: [
      {
        keliru: 'Menganggap semua tulisan yang ada di internet pasti benar.',
        pelurusan:
          'Di internet juga ada informasi keliru atau rekaan. Selalu cek bersama guru atau orang tua dan bandingkan dengan buku pelajaran.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih kata kunci dan tindakan berinternet yang paling tepat!',
      items: [
        {
          label: 'Kamu ingin mencari cara membuat pot gantung dari botol bekas. Kata kunci terbaik adalah ....',
          jawabanBenar: 'cara membuat pot gantung botol bekas',
          pilihan: [
            'botol',
            'cara membuat pot gantung botol bekas',
            'kemarin aku melihat botol di halaman rumah nenek',
          ],
          alasan: 'Kata kunci singkat dan spesifik memudahkan mesin pencari menemukan hasil yang tepat.',
        },
        {
          label: 'Jika situs internet meminta alamat rumahmu untuk hadiah, tindakan yang benar adalah ....',
          jawabanBenar: 'Tidak mengisi dan melapor ke orang tua/guru',
          pilihan: [
            'Langsung menulis alamat lengkap',
            'Tidak mengisi dan melapor ke orang tua/guru',
            'Membagikan ke grup teman',
          ],
          alasan: 'Data pribadi tidak boleh dibagikan sembarangan di internet.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-341-1',
        prompt: 'Sebelum mencari informasi belajar di internet, anak kelas 3 sebaiknya ....',
        options: [
          'Membuka situs apa saja diam-diam',
          'Meminta izin dan pendampingan orang tua atau guru',
          'Menulis alamat rumah di kolom komentar',
          'Mempercayai semua iklan hadiah',
        ],
        correctIndex: 1,
        explanationCorrect: 'Benar! Pendampingan orang tua atau guru menjaga kita tetap aman dan menemukan sumber belajar tepercaya.',
        explanationWrong: 'Keselamatan digital dimulai dari izin serta pendampingan orang tua atau guru.',
        cognitive: 'C2',
      },
      {
        id: 'f-341-2',
        prompt: 'Saat mencari arti kata di kamus daring/internet, hal pertama yang kita ketik di kotak pencarian adalah ....',
        options: ['Kata kunci yang tepat', 'Nomor telepon', 'Nama semua teman sekelas', 'Kalimat sangat panjang'],
        correctIndex: 0,
        explanationCorrect: 'Tepat! Kata kunci yang jelas dan singkat membantu menemukan informasi dengan cepat.',
        explanationWrong: 'Kotak pencarian diisi dengan kata kunci topik yang ingin dicari, bukan data pribadi.',
        cognitive: 'C1',
      },
    ],
    penerapanKontekstual:
      'Gunakan internet bersama orang tua untuk mencari kosakata baru dari buku bacaanmu.',
    refleksiPertanyaan: [
      'Saya tahu cara memilih kata kunci pencarian yang singkat dan jelas.',
      'Saya selalu meminta izin guru atau orang tua saat mencari informasi di internet.',
    ],
    rangkuman: [
      'Gunakan kata kunci singkat dan spesifik saat mencari informasi.',
      'Selalu didampingi orang tua/guru, jaga data pribadi, dan cek kebenaran informasi.',
    ],
    remedialKonten:
      'Ingat 3 langkah aman: Izin Guru/Orang Tua -> Pakai Kata Kunci Jelas -> Jaga Data Pribadi.',
    pengayaanKonten:
      'Tuliskan 3 kata kunci yang bisa kamu gunakan untuk mencari informasi tentang profesi di sekitar sekolahmu.',
  },

  '4.1.1': {
    iktpId: '4.1.1',
    apersepsi:
      'Saat berdiskusi di kelas tentang kegiatan piket atau permainan, temanmu mungkin punya pendapat yang berbeda denganmu. Bagaimana cara terbaik menanggapinya?',
    pemantik: 'Apa arti pendapat dan bagaimana aturan sopan saat ingin mengutarakan pendapat di depan umum?',
    tujuan:
      'Kamu dapat memahami pengertian pendapat, mengangkat tangan sebelum berbicara, dan saling menghargai saat berbeda pendapat dengan teman.',
    prasyarat: 'Pernah berdiskusi bersama teman di kelas atau kelompok belajar.',
    konsepInti: [
      'Pendapat adalah sebuah gagasan untuk menerangkan pandangan atau preferensi tertentu dan dapat bersifat tidak objektif/subjektif (Sumber Hal. 60 C.3).',
      'Apabila ingin mengutarakan pendapat di depan umum atau di kelas, sebaiknya MENGANGKAT TANGAN terlebih dahulu (Sumber Hal. 58 No. 3), bukan langsung berbicara atau berteriak.',
      'Sikap yang baik saat berbeda pendapat dengan teman adalah SALING MENGHARGAI (Sumber Hal. 60 D.2), tidak mengejek, dan mencari jalan tengah bersama.',
    ],
    contohKonkret: [
      {
        judul: 'Situasi Diskusi Kelompok (Sumber Hal. 58 & 60)',
        isi: 'Budi berpendapat taman kelas ditanami bunga mawar, sedangkan Siti mengusulkan bunga melati. Mereka mengangkat tangan bergantian, mendengarkan alasan masing-masing, lalu sepakat menanam keduanya dengan saling menghargai.',
      },
    ],
    visualNote: {
      title: 'Etika Berpendapat & Menanggapi Pendapat Teman',
      diagramType: 'tanggap_pendapat',
      caption: 'Angkat tangan -> Bicara santun dengan alasan -> Dengarkan teman -> Saling menghargai perbedaan.',
    },
    miskonsepsi: [
      {
        keliru: 'Mengira perbedaan pendapat berarti bermusuhan atau harus memaksakan pendapat sendiri.',
        pelurusan:
          'Berbeda pendapat itu wajar. Justru dengan saling menghargai, kita bisa mendapat ide yang lebih baik untuk kebaikan bersama.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih tindakan paling tepat saat berpendapat dan berdiskusi!',
      items: [
        {
          label: 'Apabila ingin mengutarakan pendapat di depan umum atau di kelas, sebaiknya ....',
          jawabanBenar: 'Mengangkat tangan terlebih dahulu',
          pilihan: [
            'Berpendapat sambil berteriak',
            'Mengangkat tangan terlebih dahulu',
            'Langsung menyela pembicaraan guru',
          ],
          alasan: 'Mengangkat tangan adalah tanda sopan meminta giliran berbicara.',
        },
        {
          label: 'Sikap yang baik saat berbeda pendapat dengan teman adalah ....',
          jawabanBenar: 'Saling menghargai',
          pilihan: ['Memaksa teman setuju', 'Saling menghargai', 'Marah dan diam'],
          alasan: 'Saling menghargai menjaga persatuan meski pilihan berbeda.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-411-1',
        prompt: 'Sebuah gagasan untuk menerangkan pandangan atau pilihan tertentu yang dapat bersifat tidak objektif disebut ....',
        options: ['Puisi', 'Pendapat', 'Fakta', 'Rima'],
        correctIndex: 1,
        explanationCorrect: 'Tepat! Pendapat adalah gagasan pribadi seseorang mengenai suatu hal.',
        explanationWrong: 'Ingat soal menjodohkan Hal. 60 C.3: gagasan menerangkan preferensi tertentu adalah pendapat.',
        cognitive: 'C1',
      },
      {
        id: 'f-411-2',
        prompt: 'Ketika temanmu menyampaikan pendapat yang berbeda dari pilihanmu, sikap yang tepat adalah ....',
        options: [
          'Menertawakan pendapatnya',
          'Mendengarkan dengan tenang dan saling menghargai',
          'Menutup telinga',
          'Menyuruhnya berhenti bicara',
        ],
        correctIndex: 1,
        explanationCorrect: 'Benar! Mendengarkan dan saling menghargai membuat diskusi kelas tetap rukun.',
        explanationWrong: 'Semua teman berhak berpendapat; kita perlu mendengarkan dan menghargainya.',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Praktikkan mengangkat tangan sebelum menjawab pertanyaan guru atau memberi usulan di kelas.',
    refleksiPertanyaan: [
      'Saya selalu mengangkat tangan sebelum berbicara di forum kelas.',
      'Saya mampu menghargai pendapat teman walaupun berbeda dengan pendapat saya.',
    ],
    rangkuman: [
      'Pendapat adalah gagasan/pandangan pribadi seseorang.',
      'Angkat tangan sebelum berpendapat dan saling menghargai saat terjadi perbedaan.',
    ],
    remedialKonten:
      'Ingat 2 kata kunci diskusi: Angkat Tangan (sebelum bicara) dan Saling Menghargai (saat berbeda).',
    pengayaanKonten:
      'Tuliskan satu kalimat tanggapan sopan jika kamu kurang setuju dengan usul teman untuk bermain di ruang kelas.',
  },

  '4.2.1': {
    iktpId: '4.2.1',
    apersepsi:
      'Lihatlah buku cerita bergambar, komik, atau poster di dinding kelas! Mengapa gambar ilustrasi dibuat berwarna-warni dan sesuai isi bacaan?',
    pemantik: 'Apa saja ragam gambar ilustrasi dan bagaimana cara menilai kesesuaian gambar?',
    tujuan:
      'Kamu dapat menyebutkan ragam gambar ilustrasi (komik, kartun, karikatur, kover, pamflet) serta menilai isi, ekspresi, dan warna ilustrasi.',
    prasyarat: 'Terbiasa mengamati gambar dalam buku bacaan atau poster.',
    konsepInti: [
      'Gambar ilustrasi berfungsi memperjelas isi teks atau cerita. Ragam gambar ilustrasi meliputi: komik, kartun, karikatur, pamflet, kover (sampul buku), dan cerita bergambar (Sumber Hal. 59 B.1 & Hal. 60 C.2). Catatan: tabloid adalah media cetak berita, bukan ragam gambar ilustrasi.',
      'Saat menilai ilustrasi gambar, perhatikan: (1) kegiatan yang dilakukan tokoh pada gambar (misal Ibu Sari menanam padi di sawah — Hal. 58; Silvia mengelap piring membantu ibu mencuci piring — Hal. 64), (2) ekspresi wajah tokoh, dan (3) kecerahan serta kesesuaian warna dengan suasana cerita.',
    ],
    contohKonkret: [
      {
        judul: 'Menilai Ilustrasi Silvia (Sumber Hal. 64 B.1)',
        isi: 'Pada gambar, tampak Ibu mencuci piring dan Silvia di sampingnya mengelap piring. Maka penilaian yang tepat: Silvia anak yang rajin, senang membantu pekerjaan orang tua, dan mengelap piring yang sudah dicuci ibu (bukan diam saja!).',
      },
      {
        judul: 'Ragam Gambar Ilustrasi (Sumber Hal. 59 & 60)',
        isi: 'Kartun (gambar tokoh lucu), Karikatur (gambar wajah/tokoh dilebih-lebihkan untuk sindiran halus/humor), Komik (cerita bergambar berpanel dan balon kata), Kover (sampul buku), Pamflet (selebaran informasi).',
      },
    ],
    visualNote: {
      title: 'Ragam Gambar Ilustrasi & 3 Aspek Penilaiannya',
      diagramType: 'ragam_ilustrasi',
      caption: 'Amati jenis ilustrasinya, lalu nilai isi kegiatan, ekspresi tokoh, serta warna gambar.',
    },
    miskonsepsi: [
      {
        keliru: 'Memasukkan "Tabloid" sebagai ragam gambar ilustrasi.',
        pelurusan:
          'Tabloid adalah jenis terbitan surat kabar/majalah, sedangkan ragam gambar ilustrasi meliputi kartun, karikatur, komik, pamflet, kover, dan cerita bergambar.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Pilih ragam ilustrasi atau penilaian gambar yang paling sesuai!',
      items: [
        {
          label: 'Manakah yang BUKAN termasuk ragam gambar ilustrasi?',
          jawabanBenar: 'Tabloid',
          pilihan: ['Kartun', 'Komik', 'Tabloid'],
          alasan: 'Tabloid adalah jenis media cetak surat kabar, bukan ragam gambar ilustrasi.',
        },
        {
          label: 'Dalam gambar, tampak Ibu Sari membungkuk menanam bibit di sawah berair. Kegiatan Ibu Sari adalah ....',
          jawabanBenar: 'Menanam padi',
          pilihan: ['Memasak nasi', 'Menanam padi', 'Menjahit baju'],
          alasan: 'Latar sawah berair dan gerakan menancapkan bibit menunjukkan aktivitas menanam padi.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-421-1',
        prompt: 'Berikut ini yang termasuk ragam gambar ilustrasi adalah ....',
        options: ['Kartun dan komik', 'Tabloid dan koran', 'Kamus dan ensiklopedia', 'Papan tulis dan kapur'],
        correctIndex: 0,
        explanationCorrect: 'Tepat! Kartun, karikatur, komik, kover, dan pamflet adalah ragam gambar ilustrasi.',
        explanationWrong: 'Ingat soal Hal. 59 B.1: ragam ilustrasi meliputi kartun, karikatur, komik, pamflet, dan kover.',
        cognitive: 'C1',
      },
      {
        id: 'f-421-2',
        prompt: 'Jika gambar menunjukkan Silvia membantu ibunya mengelap piring sambil tersenyum, sifat Silvia pada ilustrasi tersebut adalah ....',
        options: ['Pemalas', 'Rajin dan berbakti', 'Sombong', 'Pemarah'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Membantu orang tua mencuci/mengelap piring dengan senang hati menunjukkan sifat rajin.',
        explanationWrong: 'Perhatikan tindakan dan ekspresinya: membantu ibu sambil tersenyum berarti rajin dan senang membantu.',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Perhatikan gambar sampul (kover) buku cerita di perpustakaan sekolah dan tebak isi ceritanya dari warna serta ekspresi tokohnya.',
    refleksiPertanyaan: [
      'Saya mengenal berbagai ragam gambar ilustrasi seperti kartun, komik, karikatur, kover, dan pamflet.',
      'Saya dapat menilai isi, ekspresi, dan warna pada gambar ilustrasi.',
    ],
    rangkuman: [
      'Ragam gambar ilustrasi: komik, kartun, karikatur, pamflet, kover, cerita bergambar.',
      'Menilai ilustrasi mencakup kesesuaian kegiatan tokoh, ekspresi wajah, dan warna.',
    ],
    remedialKonten:
      'Ingat 5K+P Ragam Ilustrasi: Kartun, Karikatur, Komik, Kover, Pamflet.',
    pengayaanKonten:
      'Pilih satu kover buku bacaanmu dan tuliskan 2 kalimat penilaian tentang warna dan gambar tokohnya.',
  },

  '4.3.1': {
    iktpId: '4.3.1',
    apersepsi:
      'Bandingkan dua kalimat ini: "Ayah membawa tasku" dan "Tasku dibawa oleh ayah". Maknanya sama, tetapi mengapa bentuk kata kerjanya berubah dari "membawa" menjadi "dibawa"?',
    pemantik: 'Bagaimana cara mudah membedakan kalimat aktif dan kalimat pasif, lalu mengubah keduanya?',
    tujuan:
      'Kamu dapat membedakan kalimat aktif dan kalimat pasif serta mengubah kalimat aktif menjadi pasif dan sebaliknya.',
    prasyarat: 'Sudah memahami Subjek, Predikat, dan Objek pada kalimat tunggal.',
    konsepInti: [
      'Kalimat AKTIF adalah kalimat yang subjeknya MELAKUKAN tindakan atau kata kerja (Sumber Hal. 60 C.5 & Hal. 65 C.1). Kata kerjanya umumnya berawalan me- (membawa, meminjam, menjual, menanam, mengikuti) atau kata kerja aktif dasar (minum, makan).',
      'Kalimat PASIF adalah kalimat yang subjeknya DIKENAI perbuatan/tindakan (Sumber Hal. 60 C.4 & Hal. 65 C.3). Kata kerjanya umumnya berawalan di- (dibawa, dipinjam, dicangkul, digendong, diantar) dan sering diikuti kata "oleh".',
      'Cara mengubah Kalimat Aktif <-> Pasif: Tukar posisi Subjek dan Objek, lalu ubah awalan kata kerja me- menjadi di- (atau sebaliknya)!',
    ],
    contohKonkret: [
      {
        judul: 'Mengubah Pasif Menjadi Aktif (Sumber Hal. 65 E.4)',
        isi: 'Pasif: "Tasku dibawa oleh ayah." -> Aktif: "Ayah membawa tasku." | Pasif: "Pensilku dipinjam oleh Sella." -> Aktif: "Sella meminjam pensilku."',
      },
      {
        judul: 'Contoh Pasangan Aktif & Pasif Lainnya (Sumber Hal. 59 & 64)',
        isi: 'Aktif: "Rio menanam bunga mawar." / "Hana mengikuti upacara." / "Bibi menjual semangka." | Pasif: "Sepedaku dibawa kakak." / "Sawah dicangkul Kakek." / "Buku diantar oleh Diko."',
      },
    ],
    visualNote: {
      title: 'Sakelar Transformasi Aktif (me-) <-> Pasif (di-)',
      diagramType: 'aktif_pasif',
      caption: 'Tukar posisi pelaku dan objek, lalu ganti awalan me- menjadi di- (atau sebaliknya).',
    },
    miskonsepsi: [
      {
        keliru: 'Mengira kata "di" pada keterangan tempat ("di pasar", "di sekolah") menandakan kalimat pasif.',
        pelurusan:
          'Awalan "di-" pada kata kerja (dibawa, dimakan, dicuci) menandakan kalimat pasif. Sedangkan "di pasar" atau "di kamar" adalah kata depan penunjuk tempat! Cek kata kerjanya: pada "Bibi menjual semangka di pasar", kata kerjanya "menjual" (me-), jadi itu kalimat AKTIF.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Tentukan jenis kalimat atau ubahlah kalimat berikut!',
      items: [
        {
          label: '"Sawah dicangkul Kakek." Kalimat tersebut termasuk kalimat ....',
          jawabanBenar: 'Kalimat pasif',
          pilihan: ['Kalimat aktif', 'Kalimat pasif'],
          alasan: 'Subjek "Sawah" dikenai tindakan "dicangkul" (awalan di-).',
        },
        {
          label: 'Bentuk aktif dari kalimat pasif "Pensilku dipinjam oleh Sella" adalah ....',
          jawabanBenar: 'Sella meminjam pensilku.',
          pilihan: [
            'Sella dipinjam pensilku.',
            'Sella meminjam pensilku.',
            'Pensilku meminjam Sella.',
          ],
          alasan: 'Pelaku "Sella" menjadi Subjek di depan, dan "dipinjam" berubah menjadi "meminjam".',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-431-1',
        prompt: 'Manakah yang merupakan contoh kalimat AKTIF?',
        options: [
          'Cacing dimakan ayam.',
          'Bunga mawar ditanam Ibu Lisa.',
          'Bibi menjual semangka di pasar.',
          'Melon dimakan Nisa dan Nana.',
        ],
        correctIndex: 2,
        explanationCorrect: 'Tepat! "Bibi" melakukan tindakan "menjual" (awalan me-), sehingga ini kalimat aktif.',
        explanationWrong: 'Pilihan lain memakai kata kerja berawalan di- (dimakan, ditanam) yang berarti subjeknya dikenai perbuatan (pasif).',
        cognitive: 'C2',
      },
      {
        id: 'f-431-2',
        prompt: 'Ubahlah kalimat pasif "Tasku dibawa oleh ayah" menjadi kalimat aktif!',
        options: [
          'Ayah dibawa oleh tasku.',
          'Ayah membawa tasku.',
          'Tasku membawa ayah.',
          'Membawa ayah tasku.',
        ],
        correctIndex: 1,
        explanationCorrect: 'Benar! Pelaku "Ayah" dipindah ke depan menjadi Subjek dan "dibawa" menjadi "membawa".',
        explanationWrong: 'Pastikan pelaku tindakan (Ayah) menjadi Subjek di awal kalimat, lalu kata kerjanya berubah dari "dibawa" menjadi "membawa".',
        cognitive: 'C3',
      },
    ],
    penerapanKontekstual:
      'Coba gunakan Lab Transformasi Aktif-Pasif di menu Lab & Game untuk melihat animasi pertukaran Subjek dan Objek!',
    refleksiPertanyaan: [
      'Saya dapat membedakan kalimat aktif (subjek melakukan) dan pasif (subjek dikenai).',
      'Saya bisa mengubah kalimat pasif menjadi aktif maupun sebaliknya.',
    ],
    rangkuman: [
      'Kalimat aktif: Subjek melakukan tindakan (umumnya kata kerja me-).',
      'Kalimat pasif: Subjek dikenai tindakan (umumnya kata kerja di-).',
      'Mengubah aktif <-> pasif dilakukan dengan menukar posisi S & O serta mengubah imbuhan me- <-> di-.',
    ],
    remedialKonten:
      'Fokus pada kata kerjanya: me- (melakukan) = AKTIF; di- (dikenai) = PASIF. Jangan terkecoh kata tempat "di pasar"!',
    pengayaanKonten:
      'Buatlah 2 pasang kalimat aktif dan pasif tentang aktivitasmu membantu orang tua di rumah.',
  },

  '4.4.1': {
    iktpId: '4.4.1',
    apersepsi:
      'Puisi memiliki bahasa yang indah dan tersusun rapi dalam bait-bait. Mengapa puisi terasa merdu ketika dibacakan dengan ekspresi dan suara yang jelas?',
    pemantik: 'Apa perbedaan ide pokok dengan ide pendukung, dan apa yang disebut rima pada puisi?',
    tujuan:
      'Kamu dapat memahami isi dan kosakata puisi (bait, rima), membedakan ide pokok dan ide pendukung, serta menuliskan kesimpulan sederhana.',
    prasyarat: 'Sudah memahami gagasan pokok (Bab 1) dan ide pokok teks (Bab 3).',
    konsepInti: [
      'Puisi adalah karya sastra yang tersusun dalam bentuk bait-bait (Sumber Hal. 60 C.1 & Hal. 63 No. 9).',
      'Persamaan bunyi di akhir baris sebuah puisi disebut RIMA (Sumber Hal. 66 Remedial No. 5).',
      'Untuk memahami isi puisi, pahami kosakata di dalamnya: contoh "cerah" artinya terang (Hal. 27), "senyum dari hati" artinya senyum yang tulus (Hal. 58), "nahkoda" adalah orang yang mengemudikan kapal (Hal. 60).',
      'Dalam paragraf, kalimat yang menjelaskan ide pokok disebut KALIMAT PENDUKUNG / IDE PENDUKUNG (Sumber Hal. 60 D.1 — koreksi dari tulisan pensil keliru pada foto). Kesimpulan adalah ringkasan akhir dari ide pokok dan pendukung bacaan.',
    ],
    contohKonkret: [
      {
        judul: 'Memahami Isi Puisi "Guruku" & "Senyum" (Sumber Hal. 58 & 64)',
        isi: 'Puisi "Guruku" ("Dengan sabar kau didik aku / Dengan tekun kau bimbing aku / Hingga kutahu segala ilmu") menceritakan jasa dan kesabaran GURU. Puisi "Senyum adalah sinar kecil bahagia" mengungkapkan bahwa senyum yang tulus menghangatkan hati dan menyapa setiap langkah.',
      },
      {
        judul: 'Ide Pokok, Ide Pendukung, dan Kesimpulan',
        isi: 'Ide pokok = "Senyum membuat suasana kelas lebih hangat." | Ide pendukung = "Rina selalu tersenyum kepada teman-temannya dan sigap menolong Dika." | Kesimpulan = "Senyum dan sikap saling menolong menciptakan kelas yang rukun."',
      },
    ],
    visualNote: {
      title: 'Struktur Puisi (Bait & Rima) + Piramida Ide Pokok -> Kesimpulan',
      diagramType: 'puisi_kesimpulan',
      caption: 'Puisi tersusun atas bait dan rima; bacaan disimpulkan dari ide pokok dan ide pendukungnya.',
    },
    miskonsepsi: [
      {
        keliru: 'Menjawab "Puisi" untuk pertanyaan "Kalimat yang menjelaskan ide pokok disebut ...." (seperti coretan pada LKS hal. 60 D.1).',
        pelurusan:
          'Kalimat yang menjelaskan ide pokok disebut KALIMAT PENDUKUNG atau IDE PENDUKUNG, bukan puisi.',
      },
      {
        keliru: 'Mengira puisi "Aku Ingin Menjadi Guru" ditulis oleh seorang guru (Hal. 59 B.2).',
        pelurusan:
          'Judulnya "Aku Ingin Menjadi Guru" ("Cita-citaku ingin menjadi sepertimu"), berarti puisi itu ditulis oleh seorang MURID yang bercita-cita menjadi guru dan ditujukan untuk gurunya.',
      },
    ],
    aktivitasInteraktif: {
      instruksi: 'Jawab pertanyaan tentang puisi dan ide pendukung berikut!',
      items: [
        {
          label: 'Persamaan bunyi di akhir baris sebuah puisi disebut ....',
          jawabanBenar: 'Rima',
          pilihan: ['Bait', 'Rima', 'Konflik'],
          alasan: 'Rima adalah persamaan bunyi pada akhir baris-baris puisi.',
        },
        {
          label: 'Kalimat yang berfungsi menjelaskan ide pokok dalam paragraf disebut ....',
          jawabanBenar: 'Ide pendukung / kalimat pendukung',
          pilihan: ['Ide pendukung / kalimat pendukung', 'Puisi', 'Judul'],
          alasan: 'Ide pendukung memberikan penjelasan atau contoh bagi ide pokok.',
        },
      ],
    },
    latihanFormatif: [
      {
        id: 'f-441-1',
        prompt: 'Puisi tersusun dalam bentuk ....',
        options: ['Paragraf panjang', 'Bait-bait', 'Tabel angka', 'Daftar belanja'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Kumpulan beberapa baris puisi membentuk bait-bait.',
        explanationWrong: 'Cerita disusun dalam paragraf, sedangkan puisi tersusun dalam bentuk bait-bait.',
        cognitive: 'C1',
      },
      {
        id: 'f-441-2',
        prompt: '"Senyum dari hati, tanda suka cita." Maksud ungkapan "senyum dari hati" dalam puisi tersebut adalah ....',
        options: [
          'Senyum yang dipaksakan',
          'Senyum palsu',
          'Senyum yang tulus',
          'Senyum karena terpaksa',
        ],
        correctIndex: 2,
        explanationCorrect: 'Tepat! Senyum yang berasal dari hati berarti senyum yang tulus penuh kebaikan.',
        explanationWrong: 'Dari hati menunjukkan perasaan jujur dan tulus, bukan terpaksa atau palsu.',
        cognitive: 'C2',
      },
    ],
    penerapanKontekstual:
      'Bacalah satu bait puisi pendek di depan keluarga atau cermin dengan suara jelas, pelafalan tepat, dan mimik wajah ekspresif.',
    refleksiPertanyaan: [
      'Saya mengenal unsur puisi (bait, rima) dan memahami isi puisi sederhana.',
      'Saya dapat membedakan ide pokok, ide pendukung, dan membuat kesimpulan singkat.',
    ],
    rangkuman: [
      'Puisi tersusun dalam bait-bait dan memiliki persamaan bunyi di akhir baris yang disebut rima.',
      'Ide pendukung menjelaskan ide pokok; kesimpulan merangkum inti bacaan secara utuh.',
    ],
    remedialKonten:
      'Ingat pasangan istilah: Bait = susunan baris puisi; Rima = bunyi akhir baris puisi; Ide pendukung = penjelas ide pokok.',
    pengayaanKonten:
      'Tuliskan 1 bait puisi (4 baris) tentang senyum atau teman sebangkumu dengan bunyi akhir yang berima!',
  },
};

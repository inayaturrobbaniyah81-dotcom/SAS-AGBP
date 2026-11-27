import { Question } from '../types';
import resiPenerimaWedaImg from '../assets/images/resi_penerima_weda_1795819707665.jpg';
import penerapanCaturWedaImg from '../assets/images/penerapan_catur_weda_1795819709001.jpg';
import pancaMahaBhutaAlitImg from '../assets/images/panca_maha_bhuta_alit_1795819709316.jpg';
import harmoniBhuanaAlitImg from '../assets/images/harmoni_bhuana_agung_alit_1795819710066.jpg';
import brahmacariBelajarImg from '../assets/images/brahmacari_asrama_belajar_1795819710488.jpg';
import tahapanCaturAsramaImg from '../assets/images/tahapan_catur_asrama_1795819710632.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (18 SOAL: ID 1 s.d. 18)
  // =========================================================================

  // --- BAB 1: WEDA SMERTI (ID 1 - 7) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Pengertian Weda',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Mudah',
    text: 'Secara etimologi (asal kata), kata "Weda" berasal dari bahasa Sanskerta, yaitu dari akar kata "Vid" yang memiliki arti...',
    options: [
      { id: 'A', text: 'Pengetahuan suci atau kebijaksanaan sejati' },
      { id: 'B', text: 'Upacara korban suci dan persembahan' },
      { id: 'C', text: 'Tempat tinggal para pertapa di hutan' },
      { id: 'D', text: 'Perjalanan hidup manusia di dunia fana' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kata Weda berasal dari akar kata bahasa Sanskerta "Vid" yang berarti mengetahui, ilmu pengetahuan suci, atau kebijaksanaan tertinggi yang menjadi kitab suci umat Hindu.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Sifat-sifat Weda',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Sedang',
    text: 'Ajaran kitab suci Weda tidak berawal dan tidak berakhir, serta bersumber langsung dari wahyu Sang Hyang Widhi Wasa sehingga bukan karangan manusia. Sifat Weda yang bermakna "bukan buatan manusia" disebut...',
    options: [
      { id: 'A', text: 'Anadi Ananta' },
      { id: 'B', text: 'Apauruseya' },
      { id: 'C', text: 'Upaweda' },
      { id: 'D', text: 'Sthula Sarira' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sifat-sifat Weda antara lain:\n- Apauruseya: bukan buatan atau karangan manusia, melainkan wahyu Tuhan.\n- Anadi Ananta: tidak berawal dan tidak berakhir (kekal abadi).\n- Sanatana: berlaku sepanjang zaman.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Kedudukan Weda',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Mudah',
    text: 'Dalam ajaran agama Hindu, kelompok kitab suci yang merupakan himpunan ingatan, penafsiran, serta pedoman pelaksanaan ajaran Weda Sruti seperti Manawa Dharmasastra, Itihasa, dan Purana disebut...',
    options: [
      { id: 'A', text: 'Weda Sruti' },
      { id: 'B', text: 'Weda Smerti' },
      { id: 'C', text: 'Catur Asrama' },
      { id: 'D', text: 'Tri Sarira' },
    ],
    correctAnswer: 'B',
    explanation:
      'Weda dikelompokkan menjadi dua bagian utama, yaitu Weda Sruti (wahyu langsung yang didengar para Maha Rsi) dan Weda Smerti (ingatan atau penjelasan/penjabaran hukum dan etika dari Sruti, seperti Dharmasastra, Wedangga, Upaweda, Itihasa, dan Purana).',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Penyusun Kitab Weda Samhita',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Mudah',
    imageUrl: resiPenerimaWedaImg,
    imageCaption: 'Ilustrasi Maha Rsi yang menerima dan menghimpun wahyu suci Weda.',
    text: 'Perhatikan gambar di atas! Wahyu suci Sang Hyang Widhi Wasa diterima oleh para Maha Rsi melalui pendengaran batin dalam samadhi. Tokoh Maha Rsi agung yang berjasa menghimpun dan menyusun kitab Catur Weda Samhita ke dalam empat bagian utama adalah...',
    options: [
      { id: 'A', text: 'Maha Rsi Wyasa (Byasa)' },
      { id: 'B', text: 'Maha Rsi Walmiki' },
      { id: 'C', text: 'Maha Rsi Manu' },
      { id: 'D', text: 'Maha Rsi Agastya' },
    ],
    correctAnswer: 'A',
    explanation:
      'Maha Rsi Wyasa (sering disebut Bhagawan Byasa atau Wedawyasa) adalah Maha Rsi yang menghimpun wahyu Weda menjadi empat kitab Catur Weda Samhita, kemudian mengajarkannya kepada empat murid utamanya (Paila, Waisampayana, Jaimini, dan Sumantu).',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Penyusun Kitab Weda Samhita',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Sedang',
    text: 'Maha Rsi Wyasa dibantu oleh empat murid utamanya dalam menyebarluaskan Catur Weda Samhita. Pasangan antara Maha Rsi penyusun dan kitab Weda Samhita yang tepat adalah...',
    options: [
      { id: 'A', text: 'Rsi Paila menyusun kitab Samaweda' },
      { id: 'B', text: 'Rsi Waisampayana menyusun kitab Yajurweda' },
      { id: 'C', text: 'Rsi Jaimini menyusun kitab Atharwaweda' },
      { id: 'D', text: 'Rsi Sumantu menyusun kitab Rgweda' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pembagian empat Maha Rsi penyusun/penerima Catur Weda Samhita dari Maha Rsi Wyasa adalah:\n1. Rsi Paila -> Rgweda Samhita\n2. Rsi Waisampayana -> Yajurweda Samhita\n3. Rsi Jaimini -> Samaweda Samhita\n4. Rsi Sumantu -> Atharwaweda Samhita.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Penerapan Catur Weda dalam Kehidupan Sehari-hari',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Mudah',
    imageUrl: penerapanCaturWedaImg,
    imageCaption: 'Seorang siswa Hindu melaksanakan persembahyangan Tri Sandhya dengan penuh khidmat.',
    text: 'Perhatikan gambar di atas! Kegiatan seorang siswa yang rutin melaksanakan sembahyang Tri Sandhya dengan melantunkan puja mantra untuk memuji keagungan Sang Hyang Widhi Wasa merupakan penerapan dari isi bagian Catur Weda yang berisi puji-pujian, yaitu...',
    options: [
      { id: 'A', text: 'Rgweda' },
      { id: 'B', text: 'Yajurweda' },
      { id: 'C', text: 'Samaweda' },
      { id: 'D', text: 'Atharwaweda' },
    ],
    correctAnswer: 'A',
    explanation:
      'Rgweda adalah bagian pertama Catur Weda yang berisi kumpulan mantra puji-pujian (Rc) untuk mengagungkan kebesaran Sang Hyang Widhi Wasa. Mengucapkan doa dan puja mantra saat Tri Sandhya merupakan wujud pengamalan ajaran Rgweda.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Penerapan Catur Weda dalam Kehidupan Sehari-hari',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Sedang',
    text: 'Putu bersama teman-temannya di sekolah berlatih melantunkan kidung suci (Dharma Gita) untuk mengiringi upacara Saraswati. Sikap dan kegiatan Putu tersebut mencerminkan penerapan ajaran dari bagian Catur Weda, yaitu...',
    options: [
      { id: 'A', text: 'Rgweda karena berisi mantra penyembuhan penyakit' },
      { id: 'B', text: 'Yajurweda karena berisi aturan tata negara' },
      { id: 'C', text: 'Samaweda karena berisi nyanyian atau lagu-lagu suci keagamaan' },
      { id: 'D', text: 'Atharwaweda karena hanya berisi cerita kepahlawanan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Samaweda berasal dari kata "Sama" yang berarti nyanyian suci atau melodi. Melantunkan kidung suci / Dharma Gita saat persembahyangan merupakan penerapan ajaran Samaweda.',
  },

  // --- BAB 2: BHUANA ALIT (ID 8 - 12) ---
  {
    id: 8,
    type: 'pg',
    topic: 'Pengertian Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Mudah',
    text: 'Dalam ajaran agama Hindu, istilah "Bhuana Alit" memiliki arti...',
    options: [
      { id: 'A', text: 'Alam semesta beserta seluruh tata surya (makrokosmos)' },
      { id: 'B', text: 'Alam kecil atau badan/tubuh makhluk hidup khususnya manusia (mikrokosmos)' },
      { id: 'C', text: 'Empat tahapan kehidupan manusia sejak lahir sampai tua' },
      { id: 'D', text: 'Kitab suci yang berisi himpunan hukum adat dan tata upacara' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bhuana Alit berasal dari kata "Bhuana" (alam/dunia) dan "Alit" (kecil), yaitu alam kecil atau tubuh manusia (mikrokosmos). Sedangkan Bhuana Agung adalah alam semesta yang luas (makrokosmos).',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Unsur-unsur Pembentuk Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Mudah',
    imageUrl: pancaMahaBhutaAlitImg,
    imageCaption: 'Ilustrasi lima unsur alam Panca Maha Bhuta yang membentuk tubuh manusia (Bhuana Alit).',
    text: 'Perhatikan gambar di atas! Tubuh manusia (Bhuana Alit) dibentuk oleh lima unsur kasar yang disebut Panca Maha Bhuta. Unsur "Apah" (zat cair) pada tubuh manusia berwujud sebagai...',
    options: [
      { id: 'A', text: 'Tulang, daging, kulit, dan kuku' },
      { id: 'B', text: 'Darah, keringat, air liur, dan cairan tubuh' },
      { id: 'C', text: 'Suhu panas tubuh dan cahaya penglihatan' },
      { id: 'D', text: 'Udara pernapasan yang keluar masuk paru-paru' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lima unsur Panca Maha Bhuta dalam Bhuana Alit:\n- Pertiwi (zat padat): tulang, daging, kulit, kuku, rambut\n- Apah (zat cair): darah, keringat, air liur, urine\n- Teja (zat panas/api): suhu tubuh, sinar mata, energi pencernaan\n- Bayu (zat angin/udara): napas/prana\n- Akasa (ruang/ether): rongga mulut, dada, dan perut.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Proses Terbentuknya Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Sukar',
    text: 'Menurut ajaran filsafat Samkhya dan Weda dalam agama Hindu, awal mula proses terciptanya Bhuana Alit (dan Bhuana Agung) terjadi karena adanya pertemuan antara dua unsur utama yang bersifat rohani dan kebendaan, yaitu...',
    options: [
      { id: 'A', text: 'Brahma dan Wisnu' },
      { id: 'B', text: 'Purusa dan Prakrti (Pradhana)' },
      { id: 'C', text: 'Rgweda dan Samaweda' },
      { id: 'D', text: 'Wanaprastha dan Bhiksuka' },
    ],
    correctAnswer: 'B',
    explanation:
      'Proses terciptanya Bhuana Agung dan Bhuana Alit berawal dari pertemuan Purusa (unsur kejiwaan/kesadaran) dengan Prakrti atau Pradhana (unsur kebendaan/alam), yang kemudian berevolusi melalui Citta, Buddhi, Manah, Ahamkara, Dasendriya, Panca Tan Matra, hingga Panca Maha Bhuta yang membentuk fisik tubuh manusia.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Proses Terbentuknya Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Sedang',
    imageUrl: harmoniBhuanaAlitImg,
    imageCaption: 'Keselarasan antara alam semesta (Bhuana Agung) dan tubuh manusia (Bhuana Alit).',
    text: 'Perhatikan gambar di atas! Tubuh manusia (Bhuana Alit) dan alam semesta (Bhuana Agung) sama-sama terbentuk dari unsur Panca Maha Bhuta. Berdasarkan proses penciptaannya, apabila manusia merusak kelestarian alam di Bhuana Agung, maka akibat yang dirasakan Bhuana Alit adalah...',
    options: [
      { id: 'A', text: 'Tubuh manusia menjadi semakin kuat karena terbiasa polusi' },
      { id: 'B', text: 'Kesehatan jasmani dan ketenangan batin manusia ikut terganggu' },
      { id: 'C', text: 'Tidak ada hubungan sama sekali antara alam dan tubuh manusia' },
      { id: 'D', text: 'Unsur Panca Maha Bhuta dalam tubuh berubah menjadi kitab suci' },
    ],
    correctAnswer: 'B',
    explanation:
      'Karena Bhuana Alit dan Bhuana Agung sama-sama tersusun dari Panca Maha Bhuta, keduanya saling terhubung. Menjaga udara, air, tanah, dan alam tetap bersih akan menjaga kesehatan Bhuana Alit (tubuh dan jiwa manusia).',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Unsur-unsur Pembentuk Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Sedang',
    text: 'Selain Panca Maha Bhuta, tubuh manusia (Bhuana Alit) memiliki tiga lapisan badan yang disebut Tri Sarira. Lapisan badan halus berupa pikiran, perasaan, dan energi yang tidak terlihat oleh mata biasa disebut...',
    options: [
      { id: 'A', text: 'Sthula Sarira' },
      { id: 'B', text: 'Suksma Sarira' },
      { id: 'C', text: 'Antahkarana Sarira' },
      { id: 'D', text: 'Panca Tan Matra' },
    ],
    correctAnswer: 'B',
    explanation:
      'Tri Sarira terdiri dari:\n1. Sthula Sarira: badan kasar yang tampak (tersusun dari Panca Maha Bhuta).\n2. Suksma Sarira: badan halus (alam pikiran, budhi, indria, perasaan).\n3. Antahkarana Sarira: badan penyebab paling halus (Atman / Sang Hyang Jiwa).',
  },

  // --- BAB 3: CATUR ASRAMA (ID 13 - 18) ---
  {
    id: 13,
    type: 'pg',
    topic: 'Pengertian Catur Asrama',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Mudah',
    text: 'Kata "Catur Asrama" berasal dari kata "Catur" yang berarti empat dan "Asrama" yang berarti tempat atau jenjang/tahapan. Dengan demikian, pengertian Catur Asrama dalam agama Hindu adalah...',
    options: [
      { id: 'A', text: 'Empat jenis pengelompokan kitab suci Weda Sruti' },
      { id: 'B', text: 'Empat tahapan atau jenjang kehidupan manusia untuk mencapai kesempurnaan' },
      { id: 'C', text: 'Empat kewajiban anak terhadap orang tua di rumah' },
      { id: 'D', text: 'Empat unsur zat cair yang ada di alam semesta' },
    ],
    correctAnswer: 'B',
    explanation:
      'Catur Asrama adalah ajaran tentang empat jenjang atau tahapan kehidupan manusia berlandaskan dharma (Brahmacari, Grhastha, Wanaprastha, dan Bhiksuka/Sannyasa) menuju tujuan hidup tertinggi (Moksartham Jagadhita ya ca iti Dharma).',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Bagian-bagian Catur Asrama',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Mudah',
    imageUrl: brahmacariBelajarImg,
    imageCaption: 'Siswa sekolah dasar sedang tekun menuntut ilmu bersama guru di kelas.',
    text: 'Perhatikan gambar di atas! Para siswa SD Kelas VI yang sedang berada pada masa menuntut ilmu pengetahuan dan membina budi pekerti luhur di sekolah sedang menjalani tahapan Catur Asrama yang pertama, yaitu...',
    options: [
      { id: 'A', text: 'Brahmacari Asrama' },
      { id: 'B', text: 'Grhastha Asrama' },
      { id: 'C', text: 'Wanaprastha Asrama' },
      { id: 'D', text: 'Bhiksuka Asrama' },
    ],
    correctAnswer: 'A',
    explanation:
      'Brahmacari Asrama adalah tahapan pertama dalam Catur Asrama, yaitu masa berguru atau menuntut ilmu pengetahuan serta melatih pengendalian diri sebelum memasuki kehidupan berumah tangga.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Bagian-bagian Catur Asrama',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Mudah',
    text: 'Tahapan kedua dalam Catur Asrama yang merupakan masa berumah tangga, membangun keluarga yang rukun dan sejahtera, serta mencari nafkah secara halal berlandaskan dharma disebut...',
    options: [
      { id: 'A', text: 'Brahmacari Asrama' },
      { id: 'B', text: 'Grhastha Asrama' },
      { id: 'C', text: 'Wanaprastha Asrama' },
      { id: 'D', text: 'Sannyasa Asrama' },
    ],
    correctAnswer: 'B',
    explanation:
      'Grhastha Asrama adalah jenjang kehidupan kedua dalam Catur Asrama, yaitu masa berumah tangga (perkawinan), mengasuh anak, bekerja dengan jujur (artha), serta melaksanakan Panca Yajna sebagai tulang punggung masyarakat.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Bagian-bagian Catur Asrama',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Sedang',
    imageUrl: tahapanCaturAsramaImg,
    imageCaption: 'Empat jenjang kehidupan manusia dalam ajaran Catur Asrama.',
    text: 'Perhatikan gambar empat tahapan kehidupan di atas! Urutan yang benar dari tahapan pertama hingga tahapan keempat dalam Catur Asrama menurut ajaran agama Hindu adalah...',
    options: [
      { id: 'A', text: 'Brahmacari -> Grhastha -> Wanaprastha -> Bhiksuka' },
      { id: 'B', text: 'Grhastha -> Brahmacari -> Bhiksuka -> Wanaprastha' },
      { id: 'C', text: 'Wanaprastha -> Brahmacari -> Grhastha -> Bhiksuka' },
      { id: 'D', text: 'Brahmacari -> Wanaprastha -> Grhastha -> Bhiksuka' },
    ],
    correctAnswer: 'A',
    explanation:
      'Urutan empat tahapan Catur Asrama yang tepat adalah:\n1. Brahmacari (masa belajar/menuntut ilmu)\n2. Grhastha (masa berumah tangga)\n3. Wanaprastha (masa mengundurkan diri dari urusan duniawi untuk mendalami rohani)\n4. Bhiksuka / Sannyasa (masa pengabdian penuh kepada Sang Hyang Widhi dan menyebarkan dharma).',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Bagian-bagian Catur Asrama',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Sedang',
    text: 'Pada masa lanjut usia, Kakek Made mulai menyerahkan pengelolaan usaha kepada anak-anaknya yang sudah dewasa agar ia dapat lebih tenang bermeditasi, membaca kitab suci, dan membimbing cucu-cucunya dengan nasihat bijak. Tahapan kehidupan yang sedang dijalani Kakek Made adalah...',
    options: [
      { id: 'A', text: 'Brahmacari Asrama' },
      { id: 'B', text: 'Grhastha Asrama' },
      { id: 'C', text: 'Wanaprastha Asrama' },
      { id: 'D', text: 'Sukla Brahmacari' },
    ],
    correctAnswer: 'C',
    explanation:
      'Wanaprastha Asrama adalah masa mulai mengurangi keterikatan terhadap urusan duniawi dan memfokuskan diri pada kehidupan spiritual, ketenangan batin, serta memberi keteladanan bagi generasi penerus.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Catur Asrama dalam Kehidupan Sehari-hari',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Sedang',
    text: 'Komang adalah siswa kelas VI SD yang sedang menjalani masa Brahmacari Asrama. Berikut ini yang merupakan contoh penerapan ajaran Brahmacari Asrama paling tepat di sekolah adalah...',
    options: [
      { id: 'A', text: 'Mengabaikan tugas sekolah demi bermain gim sepanjang hari' },
      { id: 'B', text: 'Belajar dengan tekun, bersikap jujur saat ulangan, dan menghormati guru' },
      { id: 'C', text: 'Menuntut teman-teman untuk selalu mengerjakan tugas kelompok sendirian' },
      { id: 'D', text: 'Mengasingkan diri ke hutan dan berhenti mengikuti pelajaran sekolah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada masa Brahmacari Asrama, kewajiban utama seorang siswa adalah tekun menuntut ilmu (Aguron-guron), menjaga kedisiplinan, bersikap jujur, dan menghormati Catur Guru (terutama Guru Rupaka dan Guru Pengajian).',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: ID 19 s.d. 21)
  // Ketentuan: Kemungkinan lebih dari 1 jawaban benar, setiap soal memiliki 3 pilihan jawaban!
  // =========================================================================

  {
    id: 19,
    type: 'pgk',
    topic: 'Sifat-sifat & Kedudukan Weda',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Sedang',
    text: 'Kitab suci Weda memiliki sifat-sifat istimewa dan kedudukan tinggi sebagai sumber ajaran agama Hindu. Pilihlah pernyataan yang BENAR mengenai sifat dan kedudukan Weda (jawaban benar lebih dari satu):',
    options: [
      { id: 'A', text: 'Weda bersifat Apauruseya, artinya wahyu suci Tuhan bukan karangan manusia' },
      { id: 'B', text: 'Weda Smerti berkedudukan sebagai penjelas dan pedoman hukum dari ajaran Weda Sruti' },
      { id: 'C', text: 'Weda hanya berlaku untuk masa lampau dan tidak dapat diterapkan pada zaman modern' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Pernyataan A benar (Apauruseya = wahyu Tuhan). Pernyataan B benar (Smerti menjabarkan ajaran Sruti menjadi pedoman hukum, etika, Itihasa, dan Purana). Pernyataan C salah karena Weda bersifat Sanatana (kekal dan relevan sepanjang zaman).',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Unsur-unsur Pembentuk Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Sedang',
    text: 'Tubuh manusia sebagai Bhuana Alit terbentuk dari unsur-unsur alam dan sifat kejiwaan tertentu. Pilihlah pernyataan yang BENAR tentang unsur pembentuk Bhuana Alit (jawaban benar lebih dari satu):',
    options: [
      { id: 'A', text: 'Unsur Teja dalam tubuh manusia berwujud panas tubuh, energi pencernaan, dan sinar mata' },
      { id: 'B', text: 'Unsur Akasa dalam tubuh manusia berupa darah, keringat, dan air mata' },
      { id: 'C', text: 'Unsur Pertiwi membentuk bagian tubuh yang padat seperti tulang, daging, kulit, dan kuku' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Pernyataan A benar (Teja = zat api/panas). Pernyataan C benar (Pertiwi = zat padat). Pernyataan B salah karena darah, keringat, dan air mata merupakan wujud unsur Apah (zat cair), sedangkan Akasa adalah rongga dalam tubuh.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Catur Asrama dalam Kehidupan Sehari-hari',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Sukar',
    text: 'Setiap orang menjalankan peran sesuai tahap kehidupannya dalam Catur Asrama. Pilihlah contoh penerapan Catur Asrama dalam kehidupan sehari-hari yang TEPAT (jawaban benar lebih dari satu):',
    options: [
      { id: 'A', text: 'Anak usia sekolah dasar pada tahap Wanaprastha meninggalkan sekolah demi mengurus rumah tangga' },
      { id: 'B', text: 'Seorang siswa pada tahap Brahmacari belajar rajin dan berbakti kepada orang tua serta guru' },
      { id: 'C', text: 'Orang tua pada tahap Grhastha bekerja jujur untuk menafkahi keluarga serta melaksanakan yajna' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      'Pernyataan B dan C merupakan penerapan yang tepat untuk Brahmacari (masa pelajar) dan Grhastha (masa berumah tangga). Pernyataan A salah karena anak SD berada pada masa Brahmacari, bukan Wanaprastha.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI / BENAR-SALAH (9 SOAL: ID 22 s.d. 30)
  // Ketentuan: Setiap soal memiliki 3 deskripsi/pernyataan yang harus dijawab Benar/Salah!
  // =========================================================================

  // --- BAB 1: WEDA SMERTI (ID 22 - 24) ---
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Pengertian & Sifat-sifat Weda',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Mudah',
    text: 'Bacalah setiap pernyataan mengenai pengertian dan sifat-sifat Weda berikut ini, lalu tentukan apakah pernyataan tersebut BENAR atau SALAH:',
    statements: [
      {
        id: 's1',
        text: 'Secara harfiah, kata Weda berasal dari akar kata "Vid" yang berarti pengetahuan suci.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Sifat Weda yang disebut "Anadi Ananta" berarti ajaran Weda tidak berawal dan tidak berakhir.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Kitab suci Weda ditulis oleh seorang raja di dunia sehingga kebenarannya berubah setiap tahun.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Weda berasal dari akar kata "Vid" (pengetahuan suci).\n2. Benar, Anadi Ananta berarti kekal, tiada awal dan tiada akhir.\n3. Salah, Weda bersifat Apauruseya (wahyu Tuhan) dan Sanatana (abadi), bukan karangan manusia.',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Kedudukan & Penyusun Kitab Weda Samhita',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH pada setiap pernyataan tentang kedudukan Weda dan penyusun kitab Weda Samhita berikut:',
    statements: [
      {
        id: 's1',
        text: 'Weda merupakan sumber utama dan tertinggi dari seluruh ajaran hukum dan etika agama Hindu.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Maha Rsi Wyasa menghimpun Weda menjadi empat bagian Samhita: Rgweda, Yajurweda, Samaweda, dan Atharwaweda.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Kitab Ramayana dan Mahabharata termasuk bagian kelompok Weda Sruti karena langsung berupa lagu pujaan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Weda adalah sumber hukum tertinggi umat Hindu.\n2. Benar, Catur Weda Samhita dihimpun oleh Maha Rsi Wyasa.\n3. Salah, Itihasa (Ramayana dan Mahabharata) termasuk ke dalam kelompok Upaweda pada Weda Smerti.',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Penerapan Catur Weda dalam Kehidupan Sehari-hari',
    elemen: 'Bab 1: Weda Smerti',
    difficulty: 'Sedang',
    text: 'Evaluasilah contoh penerapan Catur Weda dalam kehidupan sehari-hari pada tabel pernyataan berikut (pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Melaksanakan persembahyangan Tri Sandhya dan menghaturkan doa syukur merupakan wujud pengamalan ajaran Rgweda.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Membantu teman yang sedang kesulitan dengan tulus ikhlas merupakan penerapan ajaran yajna dalam Yajurweda.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Menjaga kesehatan tubuh dan kebersihan lingkungan tidak berkaitan dengan ajaran Weda sama sekali.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Rgweda memuat mantra puja dan doa syukur.\n2. Benar, Yajurweda memuat ajaran yajna dan persembahan tulus dalam kehidupan.\n3. Salah, Atharwaweda (termasuk Ayurweda) mengajarkan ilmu pengobatan dan pemeliharaan kesehatan tubuh serta lingkungan.',
  },

  // --- BAB 2: BHUANA ALIT (ID 25 - 27) ---
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Pengertian & Proses Terbentuknya Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Sedang',
    text: 'Tentukan nilai kebenaran (BENAR / SALAH) dari tiga pernyataan mengenai pengertian dan proses terbentuknya Bhuana Alit berikut:',
    statements: [
      {
        id: 's1',
        text: 'Bhuana Alit berarti alam kecil yang menunjuk pada tubuh manusia sebagai mikrokosmos.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Terbentuknya Bhuana Alit berawal dari pertemuan Purusa (kesadaran) dan Prakrti (unsur materi/alam).',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Bhuana Agung lebih kecil ukurannya dibandingkan dengan Bhuana Alit karena hanya meliputi satu rumah.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Bhuana Alit adalah tubuh manusia (mikrokosmos).\n2. Benar, pertemuan Purusa dan Prakrti memulai evolusi terciptanya alam dan tubuh manusia.\n3. Salah, Bhuana Agung adalah alam semesta (makrokosmos) yang jauh lebih luas daripada Bhuana Alit.',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Unsur-unsur Pembentuk Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Mudah',
    text: 'Cermati hubungan antara lima unsur Panca Maha Bhuta dengan bagian tubuh manusia (Bhuana Alit) di bawah ini, lalu tentukan BENAR atau SALAH:',
    statements: [
      {
        id: 's1',
        text: 'Unsur Bayu pada Bhuana Alit terwujud dalam bentuk udara pernapasan (prana) yang membuat manusia hidup.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Rongga mulut, rongga dada, dan rongga perut pada manusia merupakan perwujudan dari unsur Akasa.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Tulang belulang dan daging tubuh manusia merupakan perwujudan dari unsur Teja (cahaya).',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Bayu adalah zat angin/udara (napas).\n2. Benar, Akasa adalah unsur ruang/ether (rongga tubuh).\n3. Salah, tulang dan daging merupakan perwujudan unsur Pertiwi (zat padat), bukan Teja.',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Unsur-unsur Pembentuk Bhuana Alit',
    elemen: 'Bab 2: Bhuana Alit',
    difficulty: 'Sukar',
    text: 'Selain Panca Maha Bhuta dan Tri Sarira, terdapat sifat kejiwaan Tri Guna dalam Bhuana Alit. Tentukan BENAR atau SALAH pada setiap pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Sifat Sattwam dalam Bhuana Alit mendorong manusia bersikap tenang, bijaksana, jujur, dan suka menolong.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Sifat Tamas yang berlebihan membuat seseorang menjadi pemalas, lamban, dan enggan belajar.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Sthula Sarira adalah bagian paling halus berupa Atman (jiwa) yang tidak dapat diraba.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Sattwam adalah sifat terang, tenang, dan bijaksana.\n2. Benar, Tamas adalah sifat lamban, gelap, dan malas jika berlebihan.\n3. Salah, Sthula Sarira adalah badan kasar (fisik tubuh), sedangkan Atman berada pada Antahkarana Sarira.',
  },

  // --- BAB 3: CATUR ASRAMA (ID 28 - 30) ---
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Pengertian & Bagian-bagian Catur Asrama',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Mudah',
    text: 'Bacalah pernyataan mengenai pengertian Catur Asrama dan tahap Brahmacari Asrama berikut ini, lalu pilih BENAR atau SALAH:',
    statements: [
      {
        id: 's1',
        text: 'Catur Asrama berarti empat tahapan jenjang kehidupan manusia menurut ajaran agama Hindu.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Masa Brahmacari Asrama berfokus pada kewajiban menuntut ilmu pengetahuan dan membina disiplin diri.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Siswa sekolah dasar yang rajin belajar termasuk sedang menjalani tahapan Bhiksuka Asrama.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Catur (empat) Asrama (jenjang kehidupan).\n2. Benar, Brahmacari adalah masa berguru/belajar.\n3. Salah, siswa SD sedang berada pada tahap pertama yaitu Brahmacari Asrama.',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Bagian-bagian Catur Asrama',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH pada setiap pernyataan mengenai karakteristik empat bagian Catur Asrama berikut:',
    statements: [
      {
        id: 's1',
        text: 'Pada masa Grhastha Asrama, seseorang membina rumah tangga, mencari nafkah halal, dan mendidik anak-anaknya.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Bhiksuka atau Sannyasa Asrama adalah tahap keempat di mana seseorang mengabdikan diri sepenuhnya pada dharma dan spiritual.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Pada tahap Wanaprastha, seseorang justru diwajibkan mengejar kekayaan materi sebanyak-banyaknya demi kesenangan pribadi.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, Grhastha adalah masa berumah tangga yang bertanggung jawab.\n2. Benar, Bhiksuka/Sannyasa adalah tahap akhir pengabdian suci tanpa keterikatan duniawi.\n3. Salah, pada tahap Wanaprastha seseorang justru mulai melepaskan keterikatan duniawi untuk ketenangan rohani.',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Catur Asrama dalam Kehidupan Sehari-hari',
    elemen: 'Bab 3: Catur Asrama',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH untuk contoh perilaku sehari-hari yang sesuai dengan ajaran Catur Asrama berikut ini:',
    statements: [
      {
        id: 's1',
        text: 'Menghormati nasihat ayah dan ibu di rumah serta mendengarkan guru saat belajar di kelas adalah wujud dharma pada masa Brahmacari.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Ayah dan ibu yang bekerja keras dengan jujur dan rajin melakukan Panca Yajna telah menjalankan kewajiban Grhastha Asrama.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Seseorang pada tahap Brahmacari dibebaskan dari kewajiban menjaga tata krama dan sopan santun kepada orang yang lebih tua.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, berbakti kepada Catur Guru adalah kewajiban penting seorang Brahmacari.\n2. Benar, bekerja jujur dan beryajna adalah inti dharma Grhastha.\n3. Salah, seorang Brahmacari justru wajib menjaga tata krama, disiplin, dan kesopanan (Subha Karma).',
  },
];

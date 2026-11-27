import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI)
 * Mata Pelajaran: Agama Hindu dan Budi Pekerti
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Agama Hindu dan Budi Pekerti sesuai KKTP
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan pengertian Weda sebagai kitab suci agama Hindu dengan benar.',
    indikatorSoal:
      'Disajikan pertanyaan tentang asal-usul kata dalam bahasa Sanskerta, peserta didik dapat menjelaskan arti kata Weda dari akar kata "Vid".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi dan menjelaskan sifat-sifat Weda.',
    indikatorSoal:
      'Disajikan deskripsi salah satu sifat keagungan Weda yang bukan merupakan karangan manusia, peserta didik dapat menentukan istilah sifat Weda (Apauruseya).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan kedudukan dan fungsi Weda sebagai sumber ajaran agama Hindu.',
    indikatorSoal:
      'Disajikan uraian mengenai kelompok kitab himpunan ingatan dan penjabaran hukum Hindu, peserta didik dapat mengidentifikasi kedudukan Weda Smerti.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan dan mengidentifikasi penyusun atau penerima wahyu dalam kitab Weda Samhita.',
    indikatorSoal:
      'Disajikan gambar ilustrasi Maha Rsi penerima wahyu suci, peserta didik dapat mengidentifikasi Maha Rsi Wyasa sebagai penghimpun Catur Weda Samhita.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan dan mengidentifikasi penyusun atau penerima wahyu dalam kitab Weda Samhita.',
    indikatorSoal:
      'Disajikan pilihan pasangan Maha Rsi penyusun dan bagian Catur Weda Samhita, peserta didik dapat menentukan pasangan yang tepat (Rsi Waisampayana - Yajurweda).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi bagian-bagian Catur Weda serta memberikan contoh penerapan ajarannya dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan gambar siswa melaksanakan persembahyangan Tri Sandhya, peserta didik dapat mengidentifikasi bagian Catur Weda (Rgweda) yang diamalkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi bagian-bagian Catur Weda serta memberikan contoh penerapan ajarannya dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan narasi kegiatan melantunkan Dharma Gita (kidung suci) di sekolah, peserta didik dapat mengaitkannya dengan bagian Samaweda dalam Catur Weda.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan pengertian Bhuana Alit sebagai alam kecil atau tubuh manusia.',
    indikatorSoal:
      'Disajikan istilah Bhuana Alit, peserta didik dapat menjelaskan pengertian Bhuana Alit sebagai alam kecil (mikrokosmos) atau tubuh manusia.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi, menyebutkan, dan menjelaskan unsur-unsur pembentuk Bhuana Alit.',
    indikatorSoal:
      'Disajikan gambar ilustrasi lima unsur Panca Maha Bhuta dalam tubuh manusia, peserta didik dapat mengidentifikasi wujud unsur Apah pada Bhuana Alit.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan proses terbentuknya Bhuana Alit berdasarkan ajaran agama Hindu.',
    indikatorSoal:
      'Disajikan pertanyaan mengenai awal proses terciptanya Bhuana Alit menurut ajaran Hindu, peserta didik dapat menganalisis pertemuan antara Purusa dan Prakrti.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan proses terbentuknya Bhuana Alit berdasarkan ajaran agama Hindu.',
    indikatorSoal:
      'Disajikan gambar keselarasan Bhuana Agung dan Bhuana Alit, peserta didik dapat menganalisis dampak kerusakan alam terhadap kesehatan Bhuana Alit.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi, menyebutkan, dan menjelaskan unsur-unsur pembentuk Bhuana Alit.',
    indikatorSoal:
      'Disajikan deskripsi salah satu lapisan badan pada Tri Sarira, peserta didik dapat mengidentifikasi badan halus (Suksma Sarira).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan pengertian Catur Asrama sebagai empat tahapan kehidupan manusia menurut ajaran agama Hindu.',
    indikatorSoal:
      'Disajikan pengertian asal kata Catur dan Asrama, peserta didik dapat menjelaskan makna Catur Asrama sebagai empat tahapan kehidupan manusia.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan dan menjelaskan empat bagian Catur Asrama beserta karakteristiknya.',
    indikatorSoal:
      'Disajikan gambar siswa sedang tekun belajar di kelas bersama guru, peserta didik dapat mengidentifikasi tahap Brahmacari Asrama.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan dan menjelaskan empat bagian Catur Asrama beserta karakteristiknya.',
    indikatorSoal:
      'Disajikan karakteristik masa membangun keluarga harmonis dan bekerja sesuai dharma, peserta didik dapat menyebutkan tahap Grhastha Asrama.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan dan menjelaskan empat bagian Catur Asrama beserta karakteristiknya.',
    indikatorSoal:
      'Disajikan gambar empat jenjang kehidupan manusia, peserta didik dapat mengurutkan empat bagian Catur Asrama secara tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan dan menjelaskan empat bagian Catur Asrama beserta karakteristiknya.',
    indikatorSoal:
      'Disajikan narasi tokoh lansia yang mengurangi keterikatan duniawi untuk fokus pada kegiatan rohani, peserta didik dapat menentukan tahap Wanaprastha Asrama.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi dan memberikan contoh penerapan ajaran Catur Asrama dalam kehidupan sehari-hari sesuai tahap perkembangan manusia.',
    indikatorSoal:
      'Disajikan situasi siswa kelas VI pada masa Brahmacari Asrama, peserta didik dapat memilih contoh penerapan perilaku yang tepat di lingkungan sekolah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi dan menjelaskan sifat-sifat Weda serta kedudukannya sebagai sumber ajaran agama Hindu.',
    indikatorSoal:
      'Disajikan 3 pilihan pernyataan tentang sifat dan kedudukan Weda, peserta didik dapat memilih seluruh pernyataan yang bernilai benar (PGK).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi, menyebutkan, dan menjelaskan unsur-unsur pembentuk Bhuana Alit.',
    indikatorSoal:
      'Disajikan 3 pilihan pernyataan tentang unsur Panca Maha Bhuta dalam tubuh manusia, peserta didik dapat memilih seluruh pernyataan yang benar (PGK).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi dan memberikan contoh penerapan ajaran Catur Asrama dalam kehidupan sehari-hari sesuai tahap perkembangan manusia.',
    indikatorSoal:
      'Disajikan 3 pilihan contoh penerapan peran Catur Asrama dalam kehidupan sehari-hari, peserta didik dapat mengevaluasi dan memilih pernyataan yang tepat (PGK).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan pengertian Weda dan mengidentifikasi sifat-sifat Weda.',
    indikatorSoal:
      'Disajikan 3 deskripsi terkait pengertian dan sifat-sifat Weda, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) pada masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan kedudukan Weda serta mengidentifikasi penyusun kitab Weda Samhita.',
    indikatorSoal:
      'Disajikan 3 deskripsi tentang kedudukan Weda dan Maha Rsi penghimpun Samhita, peserta didik dapat menilai kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Bab 1: Weda Smerti',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi bagian-bagian Catur Weda serta memberikan contoh penerapan ajarannya dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan 3 deskripsi contoh penerapan Catur Weda dalam aktivitas sehari-hari, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan pengertian serta proses terbentuknya Bhuana Alit berdasarkan ajaran agama Hindu.',
    indikatorSoal:
      'Disajikan 3 deskripsi terkait pengertian Bhuana Alit dan pertemuan Purusa-Prakrti, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi, menyebutkan, dan menjelaskan unsur-unsur pembentuk Bhuana Alit.',
    indikatorSoal:
      'Disajikan 3 deskripsi hubungan Panca Maha Bhuta (Bayu, Akasa, Pertiwi/Teja) dengan bagian tubuh manusia, peserta didik dapat menentukan Benar/Salah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Bab 2: Bhuana Alit',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi, menyebutkan, dan menjelaskan unsur-unsur pembentuk Bhuana Alit.',
    indikatorSoal:
      'Disajikan 3 deskripsi mengenai sifat Tri Guna dan lapisan Tri Sarira dalam Bhuana Alit, peserta didik dapat menganalisis dan menentukan Benar/Salah.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu menjelaskan pengertian Catur Asrama serta menyebutkan bagian-bagiannya.',
    indikatorSoal:
      'Disajikan 3 deskripsi tentang pengertian Catur Asrama dan fokus masa Brahmacari, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan dan menjelaskan empat bagian Catur Asrama beserta karakteristiknya.',
    indikatorSoal:
      'Disajikan 3 deskripsi karakteristik tahap Grhastha, Wanaprastha, dan Bhiksuka Asrama, peserta didik dapat menentukan Benar/Salah secara tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bab 3: Catur Asrama',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi dan memberikan contoh penerapan ajaran Catur Asrama dalam kehidupan sehari-hari sesuai tahap perkembangan manusia.',
    indikatorSoal:
      'Disajikan 3 deskripsi contoh perilaku sehari-hari sesuai tahapan Catur Asrama, peserta didik dapat mengevaluasi nilai kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan ajaran ${q.topic} dalam kehidupan sehari-hari.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('weda') || t.includes('smerti') || t.includes('sruti') || t.includes('samhita')) {
    return 'Bab 1: Weda Smerti';
  }
  if (t.includes('bhuana') || t.includes('panca maha bhuta') || t.includes('tri sarira') || t.includes('tri guna')) {
    return 'Bab 2: Bhuana Alit';
  }
  if (t.includes('asrama') || t.includes('brahmacari') || t.includes('grhastha') || t.includes('wanaprastha') || t.includes('bhiksuka')) {
    return 'Bab 3: Catur Asrama';
  }
  return 'Bab 1: Weda Smerti';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}

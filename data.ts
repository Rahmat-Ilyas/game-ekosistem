import { Species, SpeciesRole, QuizQuestion, StoryNode, ImpactEvent, GameModeId, AdaptationItem, LifecycleItem, ConservationScenario } from './types';

export const speciesData: Species[] = [
  // Produsen
  { id: 'rumput', name: 'Rumput', role: SpeciesRole.PRODUSEN, emoji: '🌿', silhouette: '🌿' },
  { id: 'padi', name: 'Padi', role: SpeciesRole.PRODUSEN, emoji: '🌾', silhouette: '🌾' },
  { id: 'kaktus', name: 'Kaktus', role: SpeciesRole.PRODUSEN, emoji: '🌵' },

  // Konsumen I
  { id: 'belalang', name: 'Belalang', role: SpeciesRole.KONSUMEN_1, emoji: '🦗', silhouette: '🦗', clues: { habitat: 'Hidup di padang rumput', diet: 'Makan tumbuhan', fact: 'Bisa melompat sangat jauh' } },
  { id: 'tikus', name: 'Tikus', role: SpeciesRole.KONSUMEN_1, emoji: '🐭', silhouette: '🐭', clues: { habitat: 'Sering ditemukan di sawah', diet: 'Makan padi dan biji-bijian', fact: 'Punya gigi depan yang terus tumbuh' } },
  { id: 'kelinci', name: 'Kelinci', role: SpeciesRole.KONSUMEN_1, emoji: '🐰', silhouette: '🐰' },
  { id: 'ulat', name: 'Ulat', role: SpeciesRole.KONSUMEN_1, emoji: '🐛', silhouette: '🐛' },
  { id: 'unta', name: 'Unta', role: SpeciesRole.KONSUMEN_1, emoji: '🐫' },


  // Konsumen II
  { id: 'ayam', name: 'Ayam', role: SpeciesRole.KONSUMEN_2, emoji: '🐔', silhouette: '🐔', clues: { habitat: 'Dipelihara di peternakan', diet: 'Makan biji-bijian dan serangga kecil', fact: 'Berkokok di pagi hari' } },
  { id: 'katak', name: 'Katak', role: SpeciesRole.KONSUMEN_2, emoji: '🐸', silhouette: '🐸', clues: { habitat: 'Suka tempat yang basah seperti kolam', diet: 'Makan serangga', fact: 'Kulitnya selalu basah' } },
  { id: 'ular', name: 'Ular', role: SpeciesRole.KONSUMEN_2, emoji: '🐍', silhouette: '🐍', clues: { habitat: 'Bisa hidup di darat dan air', diet: 'Makan hewan kecil seperti tikus dan katak', fact: 'Tidak punya kaki' } },
  { id: 'beruang-kutub', name: 'Beruang Kutub', role: SpeciesRole.KONSUMEN_2, emoji: '🐻‍❄️' },

  // Konsumen III
  { id: 'elang', name: 'Elang', role: SpeciesRole.KONSUMEN_3, emoji: '🦅', silhouette: '🦅', clues: { habitat: 'Terbang tinggi di langit', diet: 'Makan ular dan ayam', fact: 'Punya penglihatan yang sangat tajam' } },
  
  // Pengurai
  { id: 'jamur', name: 'Jamur', role: SpeciesRole.PENGURAI, emoji: '🍄', silhouette: '🍄' },
];

export const foodChain: Record<string, string[]> = {
    belalang: ['rumput', 'padi'],
    tikus: ['padi'],
    kelinci: ['rumput'],
    ulat: ['rumput'],
    ayam: ['ulat', 'padi'],
    katak: ['belalang'],
    ular: ['tikus', 'katak', 'ayam'],
    elang: ['ular', 'ayam', 'tikus'],
};

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'Siapa yang membuat makanan sendiri dari sinar matahari?',
    options: ['Konsumen', 'Produsen', 'Pengurai', 'Predator'],
    correctAnswer: 'Produsen',
  },
  {
    question: 'Dalam rantai makanan: Rumput -> Belalang -> Katak. Siapakah Konsumen I?',
    options: ['Rumput', 'Belalang', 'Katak', 'Ular'],
    correctAnswer: 'Belalang',
  },
  {
    question: 'Apa tugas utama dari jamur dalam ekosistem?',
    options: ['Dimakan hewan', 'Membuat makanan', 'Menguraikan sisa makhluk hidup', 'Berfotosintesis'],
    correctAnswer: 'Menguraikan sisa makhluk hidup',
  },
  {
    question: 'Hewan yang memakan tumbuhan disebut...',
    options: ['Karnivora', 'Herbivora', 'Omnivora', 'Produsen'],
    correctAnswer: 'Herbivora',
  },
  {
    question: 'Arah panah dalam rantai makanan menunjukkan...',
    options: ['Siapa teman siapa', 'Arah angin', 'Perpindahan energi', 'Tempat tinggal'],
    correctAnswer: 'Perpindahan energi',
  },
];

export const storyData: Record<string, StoryNode> = {
  start: {
    id: 'start',
    text: 'Pilih petualangan yang ingin kamu jalani, Penjaga Ekosistem!',
    choices: [
      { text: 'Menjaga Keseimbangan Sawah', nextId: 'sawah_start' },
      { text: 'Menyelamatkan Sungai Tercemar', nextId: 'sungai_start' },
    ],
  },
  // --- Alur Cerita Sawah ---
  sawah_start: {
    id: 'sawah_start',
    text: 'Kamu adalah penjaga sebuah ekosistem sawah. Suatu hari, kamu melihat banyak sekali tikus yang merusak padi. Apa yang akan kamu lakukan?',
    choices: [
      { text: 'Memelihara beberapa ekor ular untuk memburu tikus.', nextId: 'sawah_ular' },
      { text: 'Menggunakan banyak pestisida untuk membasmi tikus.', nextId: 'sawah_pestisida' },
    ],
  },
  sawah_ular: {
    id: 'sawah_ular',
    text: 'Ular-ular itu berhasil mengurangi populasi tikus! Namun, populasi ular jadi meningkat. Apa selanjutnya?',
    choices: [
      { text: 'Membiarkannya saja, alam akan menyeimbangkan.', nextId: 'sawah_ular_biarkan' },
      { text: 'Memburu sebagian ular karena takut berbahaya.', nextId: 'sawah_ular_buru' },
    ],
  },
  sawah_pestisida: {
    id: 'sawah_pestisida',
    text: 'Pestisida berhasil membunuh tikus, tapi juga membunuh serangga lain dan meracuni tanah. Burung-burung jadi kekurangan makanan.',
    ending: 'terganggu',
  },
  sawah_ular_biarkan: {
    id: 'sawah_ular_biarkan',
    text: 'Dengan adanya ular, populasi tikus terkendali. Beberapa elang datang dan memangsa ular, menjaga populasi ular tetap stabil. Ekosistem sawahmu seimbang!',
    ending: 'seimbang',
  },
  sawah_ular_buru: {
    id: 'sawah_ular_buru',
    text: 'Karena ular diburu, populasi tikus kembali meledak dan merusak lebih banyak padi. Keseimbangan ekosistem terganggu.',
    ending: 'terganggu',
  },
  // --- Alur Cerita Sungai ---
  sungai_start: {
    id: 'sungai_start',
    text: 'Kamu menemukan sungai di dekat desamu menjadi keruh dan bau. Ikan-ikan terlihat lemas. Apa kemungkinan penyebabnya?',
    choices: [
        { text: 'Menyelidiki limbah pabrik di hulu sungai.', nextId: 'sungai_pabrik' },
        { text: 'Melihat apakah warga membuang sampah ke sungai.', nextId: 'sungai_sampah' },
    ],
  },
  sungai_pabrik: {
    id: 'sungai_pabrik',
    text: 'Kamu menyelidiki dan benar, ada pabrik tahu yang membuang limbahnya langsung ke sungai. Apa tindakanmu?',
    choices: [
        { text: 'Melaporkan ke kepala desa dan aktivis lingkungan.', nextId: 'sungai_lapor' },
        { text: 'Menegur pemilik pabrik sendirian.', nextId: 'sungai_tegur' },
    ],
  },
  sungai_sampah: {
    id: 'sungai_sampah',
    text: 'Ternyata banyak warga yang belum sadar dan membuang sampah rumah tangga ke sungai. Apa yang kamu lakukan?',
    choices: [
        { text: 'Mengajak teman-teman kerja bakti membersihkan sungai.', nextId: 'sungai_gotong_royong' },
        { text: 'Membuat papan larangan membuang sampah di tepi sungai.', nextId: 'sungai_papan' },
    ],
  },
  sungai_lapor: {
    id: 'sungai_lapor',
    text: 'Laporanmu ditanggapi! Pabrik diberi peringatan dan diminta membuat instalasi pengolahan limbah. Sungai perlahan membaik. Apa lagi yang bisa kamu lakukan?',
    choices: [
        { text: 'Membantu menanam pohon di tepi sungai untuk pemulihan.', nextId: 'sungai_tanam_pohon' },
        { text: 'Merasa tugas sudah selesai dan pulang.', nextId: 'sungai_pulang_lapor' },
    ],
  },
  sungai_tegur: {
    id: 'sungai_tegur',
    text: 'Pemilik pabrik marah dan tidak mau mendengarkanmu. Masalah tidak selesai dan sungai tetap tercemar.',
    ending: 'terganggu',
  },
  sungai_gotong_royong: {
    id: 'sungai_gotong_royong',
    text: 'Kerja bakti berhasil! Sungai menjadi jauh lebih bersih. Warga pun menjadi lebih sadar. Apa langkah selanjutnya untuk menjaga kebersihan?',
    choices: [
        { text: 'Mengusulkan pembuatan tempat sampah komunal.', nextId: 'sungai_tempat_sampah' },
        { text: 'Mengadakan penyuluhan rutin tentang bahaya sampah.', nextId: 'sungai_penyuluhan' },
    ],
  },
  sungai_papan: {
    id: 'sungai_papan',
    text: 'Papan larangan memang dipasang, tetapi beberapa warga masih membuang sampah secara sembunyi-sembunyi saat malam. Efeknya tidak maksimal.',
    ending: 'terganggu',
  },
  sungai_tanam_pohon: {
    id: 'sungai_tanam_pohon',
    text: 'Dengan tepian sungai yang hijau dan sumber polusi yang dihentikan, ekosistem sungai pulih sepenuhnya. Ikan kembali, dan air menjadi jernih. Luar biasa!',
    ending: 'seimbang',
  },
  sungai_pulang_lapor: {
    id: 'sungai_pulang_lapor',
    text: 'Sungai memang membaik, tapi tanpa rehabilitasi lebih lanjut, butuh waktu sangat lama untuk pulih sepenuhnya. Hasilnya cukup baik, tapi bisa lebih sempurna lagi.',
    ending: 'seimbang',
  },
  sungai_tempat_sampah: {
    id: 'sungai_tempat_sampah',
    text: 'Usulan diterima! Adanya tempat sampah membuat warga tidak lagi membuang sampah ke sungai. Kebersihan terjaga. Apa lagi?',
    choices: [
        { text: 'Membantu menanam pohon di tepi sungai.', nextId: 'sungai_tanam_pohon' },
        { text: 'Merasa puas dengan hasilnya dan menjaga kebiasaan baik ini.', nextId: 'sungai_seimbang_sampah' },
    ],
  },
  sungai_penyuluhan: {
    id: 'sungai_penyuluhan',
    text: 'Penyuluhan meningkatkan kesadaran warga secara signifikan. Sungai tetap bersih karena perubahan perilaku warga. Ini adalah solusi jangka panjang yang hebat!',
    ending: 'seimbang',
  },
  sungai_seimbang_sampah: {
    id: 'sungai_seimbang_sampah',
    text: 'Sungai bersih dan warga sadar akan pentingnya menjaga lingkungan. Ekosistem perlahan pulih sepenuhnya. Kerja bagus!',
    ending: 'seimbang',
  },
};

export const gameModes: { id: GameModeId; name: string; description: string }[] = [
  { id: 'quiz', name: 'Kuis Cepat', description: 'Uji pengetahuanmu tentang ekosistem dengan pertanyaan pilihan ganda.' },
  { id: 'match', name: 'Cocok-Cocokan', description: 'Pasangkan hewan dengan perannya dalam ekosistem. Uji ingatanmu!' },
  { id: 'path', name: 'Rantai Makanan', description: 'Hubungkan makhluk hidup untuk membentuk rantai makanan yang benar.' },
  { id: 'foodweb', name: 'Jaring Makanan', description: 'Tantangan lebih sulit! Buat jaring-jaring makanan yang kompleks.' },
  { id: 'guess', name: 'Tebak Gambar', description: 'Tebak siapa aku dari siluet bayanganku. Asah ketajaman matamu!' },
  { id: 'detective', name: 'Detektif Spesies', description: 'Gunakan petunjuk untuk mengidentifikasi spesies misterius.' },
  { id: 'adaptation', name: 'Adaptasi Hebat', description: 'Cocokkan hewan dengan cara adaptasinya yang unik di lingkungannya.' },
  { id: 'lifecycle', name: 'Siklus Hidup', description: 'Urutkan tahapan siklus hidup dari berbagai makhluk, dari lahir hingga dewasa.' },
  { id: 'conservation', name: 'Penyelamat Lingkungan', description: 'Hadapi masalah lingkungan dan pilih solusi terbaik untuk menyelamatkan Bumi!' },
  { id: 'story', name: 'Pilih Cerita', description: 'Buat keputusan yang akan menentukan nasib ekosistemmu.' },
  { id: 'sim', name: 'Simulasi Ekosistem', description: 'Atur populasi dan lihat apakah kamu bisa menjaga keseimbangan.' },
  { id: 'impact', name: 'Dampak & Akibat', description: 'Lihat bagaimana sebuah kejadian bisa mempengaruhi seluruh ekosistem.' },
];

export const impactEvents: ImpactEvent[] = [
    {
        id: 'kemarau',
        title: 'Musim Kemarau Panjang',
        description: 'Kekeringan melanda! Jumlah tumbuhan (produsen) berkurang drastis. Apa dampak utamanya?',
        choices: [
            {
                text: 'Herbivora kelaparan karena kekurangan makanan.',
                outcome: { producers: -0.5, herbivores: -0.4, predators: -0.2, message: 'Benar! Kurangnya produsen membuat herbivora kelaparan, yang juga berdampak pada predator.' },
                isCorrect: true,
            },
            {
                text: 'Predator bertambah banyak karena mangsa mudah ditangkap.',
                outcome: { producers: -0.5, herbivores: -0.2, predators: 0.3, message: 'Kurang tepat. Predator akan ikut kesulitan karena mangsanya (herbivora) juga berkurang.' },
            },
            {
                text: 'Produsen tidak terpengaruh sama sekali.',
                outcome: { producers: 0, herbivores: 0, predators: 0, message: 'Tidak. Produsen seperti tumbuhan sangat bergantung pada air, jadi mereka yang paling terdampak.' },
            },
            {
                text: 'Pengurai bekerja lebih cepat dari biasanya.',
                outcome: { producers: -0.5, herbivores: -0.2, predators: -0.1, message: 'Bukan dampak utama. Kekeringan justru bisa memperlambat kerja beberapa jenis pengurai.' },
            }
        ]
    },
    {
        id: 'hujan',
        title: 'Musim Hujan Berlimpah',
        description: 'Hujan turun terus menerus membuat tumbuhan tumbuh subur! Apa dampaknya?',
        choices: [
            {
                text: 'Populasi herbivora meledak karena makanan melimpah.',
                outcome: { producers: 0.6, herbivores: 0.5, predators: 0.3, message: 'Tepat! Makanan melimpah membuat populasi herbivora meningkat, yang kemudian juga menguntungkan predator.' },
                isCorrect: true,
            },
            {
                text: 'Semua hewan punah karena kebanjiran.',
                outcome: { producers: 0.6, herbivores: -0.5, predators: -0.5, message: 'Tidak juga. Tumbuhan yang subur justru jadi sumber kehidupan, kecuali jika banjirnya sangat parah.' },
            },
            {
                text: 'Predator berkurang karena mangsanya sulit ditemukan.',
                outcome: { producers: 0.6, herbivores: 0.5, predators: -0.2, message: 'Sebaliknya, dengan herbivora yang bertambah banyak, predator justru punya lebih banyak makanan.' },
            },
            {
                text: 'Produsen berhenti tumbuh karena terlalu banyak air.',
                outcome: { producers: -0.3, herbivores: -0.2, predators: -0.1, message: 'Meskipun sebagian tanaman bisa rusak, secara umum hujan berlimpah baik untuk pertumbuhan produsen.' },
            }
        ]
    },
    {
        id: 'penyakit',
        title: 'Wabah Penyakit Herbivora',
        description: 'Sebuah penyakit menyerang para herbivora, jumlah mereka menurun drastis. Apa yang terjadi?',
        choices: [
            {
                text: 'Predator kelaparan karena kehilangan sumber makanan.',
                outcome: { producers: 0.3, herbivores: -0.6, predators: -0.4, message: 'Betul. Predator kehilangan sumber makanan utamanya, sementara produsen tumbuh subur.' },
                isCorrect: true,
            },
            {
                text: 'Produsen ikut sakit dan mati.',
                outcome: { producers: -0.4, herbivores: -0.6, predators: 0, message: 'Tidak. Produsen justru akan tumbuh subur karena lebih sedikit herbivora yang memakannya.' },
            },
            {
                text: 'Ekosistem tidak terpengaruh sama sekali.',
                outcome: { producers: 0, herbivores: -0.6, predators: 0, message: 'Sangat terpengaruh! Hilangnya satu tingkat trofik akan mengganggu seluruh keseimbangan.' },
            },
            {
                text: 'Herbivora lain datang menggantikan yang sakit.',
                outcome: { producers: -0.2, herbivores: 0, predators: 0, message: 'Mungkin dalam jangka panjang, tapi dampak langsungnya adalah predator akan kelaparan.' },
            }
        ]
    }
];

export const adaptationData: AdaptationItem[] = [
    {
        species: speciesData.find(s => s.id === 'unta')!,
        habitat: 'Gurun Pasir',
        habitatEmoji: '🏜️',
        adaptations: [
            { text: 'Punya punuk untuk menyimpan air', isCorrect: true },
            { text: 'Bulu mata panjang melindungi dari pasir', isCorrect: true },
            { text: 'Kaki tebal untuk berjalan di salju', isCorrect: false },
            { text: 'Bisa berenang sangat cepat', isCorrect: false },
        ]
    },
    {
        species: speciesData.find(s => s.id === 'beruang-kutub')!,
        habitat: 'Arktik',
        habitatEmoji: '🥶',
        adaptations: [
            { text: 'Lapisan lemak tebal agar tetap hangat', isCorrect: true },
            { text: 'Bulu putih untuk kamuflase di salju', isCorrect: true },
            { text: 'Kulit yang bisa berubah warna', isCorrect: false },
            { text: 'Tidur sepanjang musim panas (hibernasi)', isCorrect: false },
        ]
    }
];

export const lifecycleData: LifecycleItem[] = [
    {
        name: 'Katak',
        emoji: '🐸',
        stages: ['Telur', 'Berudu', 'Katak Muda', 'Katak Dewasa']
    },
    {
        name: 'Kupu-kupu',
        emoji: '🦋',
        stages: ['Telur', 'Ulat', 'Kepompong', 'Kupu-kupu']
    },
    {
        name: 'Ayam',
        emoji: '🐔',
        stages: ['Telur', 'Anak Ayam', 'Ayam Dewasa']
    }
];

export const conservationData: ConservationScenario[] = [
    {
        id: 'plastik',
        title: 'Sampah Plastik di Laut',
        problem: 'Banyak sekali sampah plastik yang berakhir di lautan, membahayakan penyu, ikan, dan burung laut. Apa solusi terbaik untuk mengurangi masalah ini?',
        emoji: '🐢',
        solutions: [
            { text: 'Mengurangi penggunaan plastik sekali pakai (sedotan, kantong).', isCorrect: true, explanation: 'Tepat! Mencegah sampah plastik dari sumbernya adalah cara paling efektif.' },
            { text: 'Membuang semua sampah ke tempat sampah biasa.', isCorrect: false, explanation: 'Meskipun lebih baik daripada ke laut, sampah ini masih bisa berakhir di TPA dan mencemari lingkungan.' },
            { text: 'Hanya memakan ikan yang ditangkap jauh dari pantai.', isCorrect: false, explanation: 'Ini tidak menyelesaikan masalah sampah plastik yang sudah ada di lautan.' },
        ]
    },
    {
        id: 'deforestasi',
        title: 'Penebangan Hutan',
        problem: 'Hutan ditebang untuk lahan pertanian dan perumahan, membuat banyak hewan kehilangan rumahnya dan menyebabkan pemanasan global. Apa yang bisa kita lakukan?',
        emoji: '🌳',
        solutions: [
            { text: 'Melakukan reboisasi atau menanam kembali pohon.', isCorrect: true, explanation: 'Benar! Menanam pohon membantu memulihkan hutan, menyediakan rumah bagi hewan, dan menyerap karbon dioksida.' },
            { text: 'Menggunakan lebih banyak kertas agar pohon cepat ditebang.', isCorrect: false, explanation: 'Ini justru akan memperburuk masalah penebangan hutan.' },
            { text: 'Pindah rumah ke area yang hutannya sudah ditebang.', isCorrect: false, explanation: 'Ini tidak membantu memulihkan hutan yang telah hilang.' },
        ]
    }
];
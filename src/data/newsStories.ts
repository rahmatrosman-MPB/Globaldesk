export interface NewsSourceItem {
  id: string;
  agency: string;
  domain: string;
  url: string;
  headline: string;
  summary: string;
  correspondentLocation: string;
  publishedAgo: string;
  verifiedFactPoint: string;
}

export interface NewsStory {
  id: string;
  category: string;
  categoryTone: 'alert' | 'primary' | 'neutral';
  timestamp: string;
  verifiedCount: number;
  headline: string;
  summaryPoints: string[];
  bernamaDateline: string;
  bernamaParagraphs: string[];
  sources: NewsSourceItem[];
  consensusNotes: string[];
}

export const INITIAL_BULLETIN_IDS = ['bnm-opr-kekal', 'asean-grid-tenaga'];

export const NEWS_STORIES: NewsStory[] = [
  {
    id: 'unsc-gaza-ceasefire',
    category: 'Perang Gaza',
    categoryTone: 'alert',
    timestamp: '15 minit lalu',
    verifiedCount: 4,
    headline:
      'Majlis Keselamatan PBB Lulus Resolusi Gencatan Senjata Segera & Akses Kemanusiaan ke Gaza',
    summaryPoints: [
      'Majlis Keselamatan PBB meluluskan resolusi mendesak gencatan senjata segera serta pembukaan semua laluan masuk bantuan kemanusiaan ke Semenanjung Gaza.',
      'Setiausaha Agung PBB memberi amaran bahawa konvoi perubatan dan bekalan makanan perlu digerakkan dalam tempoh 24 jam bagi mengelakkan krisis kebuluran lebih buruk.',
      'Malaysia menyokong penuh ketetapan tersebut dan menggesa kuasa besar dunia memastikan pelaksanaan gencatan senjata dipatuhi tanpa syarat.',
    ],
    bernamaDateline: 'NEW YORK, 25 Mac (Bernama) --',
    bernamaParagraphs: [
      'Majlis Keselamatan Pertubuhan Bangsa-Bangsa Bersatu (PBB) hari ini meluluskan resolusi yang mendesak gencatan senjata segera serta pembukaan semua laluan masuk bantuan kemanusiaan ke Semenanjung Gaza.',
      'Setiausaha Agung PBB dalam kenyataan susulan memberi amaran bahawa konvoi perubatan dan bekalan makanan perlu digerakkan dalam tempoh 24 jam bagi mengelakkan krisis kebuluran yang lebih buruk di wilayah berkenaan.',
      'Sementara itu, Malaysia menyatakan sokongan penuh terhadap ketetapan tersebut dan menggesa kuasa besar dunia memastikan pelaksanaan gencatan senjata dipatuhi tanpa syarat demi keselamatan penduduk awam.',
    ],
    consensusNotes: [
      'Keempat-empat agensi mengesahkan kelulusan resolusi gencatan senjata oleh Majlis Keselamatan PBB di New York.',
      'Agensi tempatan (Astro Awani & Berita RTM) memberi penekanan terhadap pendirian Wisma Putra dan kesiapsiagaan konvoi di Rafah.',
      'Agensi antarabangsa (Al Jazeera & BBC) memperincikan rundingan diplomatik serta mekanisme pemantauan laluan bantuan ke utara Gaza.',
    ],
    sources: [
      {
        id: 'src-aljazeera',
        agency: 'Al Jazeera',
        domain: 'aljazeera.com',
        url: 'https://aljazeera.com',
        headline: 'UN Security Council passes resolution demanding immediate Gaza ceasefire',
        summary:
          'Laporan dari New York memetik diplomat PBB bahawa resolusi terbaharu itu mewajibkan laluan selamat untuk bantuan kemanusiaan ke utara Gaza.',
        correspondentLocation: 'New York, AS',
        publishedAgo: '14 minit lalu',
        verifiedFactPoint: 'Resolusi mewajibkan koridor selamat bantuan kemanusiaan ke utara Gaza.',
      },
      {
        id: 'src-bbc',
        agency: 'BBC',
        domain: 'bbc.com',
        url: 'https://bbc.com',
        headline: 'UNSC backs immediate truce and unrestricted aid access in Gaza',
        summary:
          'Wartawan PBB BBC melaporkan undian majoriti dicapai selepas rundingan intensif berhubung mekanisme pemantauan gencatan senjata.',
        correspondentLocation: 'Ibu Pejabat PBB',
        publishedAgo: '18 minit lalu',
        verifiedFactPoint: 'Undian majoriti dicapai susulan rundingan mekanisme pemantauan.',
      },
      {
        id: 'src-awani',
        agency: 'Astro Awani',
        domain: 'astroawani.com',
        url: 'https://astroawani.com',
        headline: 'Resolusi PBB: Malaysia gesa pematuhan segera gencatan senjata Gaza',
        summary:
          'Wisma Putra menegaskan komuniti antarabangsa mesti bertindak tegas memastikan bantuan perubatan sampai kepada penduduk awam.',
        correspondentLocation: 'Kuala Lumpur',
        publishedAgo: '12 minit lalu',
        verifiedFactPoint: 'Malaysia menggesa tindakan tegas bagi memastikan bantuan perubatan tiba.',
      },
      {
        id: 'src-rtm',
        agency: 'Berita RTM',
        domain: 'berita.rtm.gov.my',
        url: 'https://berita.rtm.gov.my',
        headline: 'PBB lulus resolusi gencatan senjata Gaza, konvoi bantuan bersiap sedia',
        summary:
          'Agensi bantuan kemanusiaan PBB memaklumkan ratusan lori membawa bekalan makanan dan ubat-ubatan kini menunggu di sempadan Rafah.',
        correspondentLocation: 'Sempadan Rafah',
        publishedAgo: '21 minit lalu',
        verifiedFactPoint: 'Ratusan lori makanan dan ubat-ubatan sedang menunggu di sempadan Rafah.',
      },
    ],
  },
  {
    id: 'bnm-opr-kekal',
    category: 'Ekonomi',
    categoryTone: 'primary',
    timestamp: '42 minit lalu',
    verifiedCount: 4,
    headline:
      'Bank Negara Malaysia Kekalkan Kadar Dasar Semalaman (OPR) Pada 3.00 Peratus Bagi Menyokong Pertumbuhan',
    summaryPoints: [
      'Jawatankuasa Dasar Monetari (MPC) Bank Negara Malaysia memutuskan untuk mengekalkan Kadar Dasar Semalaman (OPR) pada paras 3.00 peratus.',
      'BNM memaklumkan inflasi teras kekal terkawal manakala perbelanjaan domestik dan pelaburan infrastruktur terus menjadi pemacu utama ekonomi negara.',
      'Penganalisis menjangkakan ringgit kekal berdaya tahan disokong oleh kestabilan dasar monetari serta permintaan eksport sektor elektrik dan elektronik.',
    ],
    bernamaDateline: 'KUALA LUMPUR, 25 Mac (Bernama) --',
    bernamaParagraphs: [
      'Bank Negara Malaysia (BNM) hari ini memutuskan untuk mengekalkan Kadar Dasar Semalaman (OPR) pada 3.00 peratus berikutan prospek pertumbuhan ekonomi domestik yang kekal berdaya tahan.',
      'Dalam kenyataan selepas mesyuarat Jawatankuasa Dasar Monetari (MPC), bank pusat itu menjelaskan pendirian dasar monetari semasa terus menyokong ekonomi serta selaras dengan penilaian semasa terhadap risiko inflasi dan pertumbuhan.',
      'Sementara itu, pakar ekonomi tempatan melihat keputusan berkenaan memberikan keyakinan kepada pasaran kewangan serta menstabilkan kos pembiayaan bagi perusahaan kecil dan sederhana.',
    ],
    consensusNotes: [
      'Semua sumber mengesahkan keputusan rasmi MPC BNM mengekalkan OPR pada kadar 3.00 peratus.',
      'Angka unjuran inflasi dan sokongan pertumbuhan domestik adalah konsisten merentas kenyataan rasmi dan laporan pasaran.',
    ],
    sources: [
      {
        id: 'src-bnm-bernama',
        agency: 'BERNAMA',
        domain: 'bernama.com',
        url: 'https://bernama.com',
        headline: 'BNM kekalkan OPR pada 3.00 peratus, dasar monetari terus sokong ekonomi',
        summary:
          'MPC menilai tekanan inflasi kekal sederhana dengan aktiviti ekonomi domestik terus berkembang dipacu pelaburan swasta dan awam.',
        correspondentLocation: 'Kuala Lumpur',
        publishedAgo: '38 minit lalu',
        verifiedFactPoint: 'OPR dikekalkan pada 3.00% selepas mesyuarat MPC.',
      },
      {
        id: 'src-bnm-awani',
        agency: 'Astro Awani',
        domain: 'astroawani.com',
        url: 'https://astroawani.com',
        headline: 'OPR kekal 3.00 peratus: Peminjam dan PKS nikmati kestabilan kadar faedah',
        summary:
          'Keputusan BNM menepati jangkaan majoriti firma penyelidikan yang mengunjurkan kadar dasar kekal stabil sepanjang tahun ini.',
        correspondentLocation: 'Kuala Lumpur',
        publishedAgo: '40 minit lalu',
        verifiedFactPoint: 'Keputusan menepati konsensus firma penyelidikan ekonomi.',
      },
      {
        id: 'src-bnm-reuters',
        agency: 'Reuters',
        domain: 'reuters.com',
        url: 'https://reuters.com',
        headline: 'Malaysia central bank holds benchmark rate at 3.00% as inflation stays mild',
        summary:
          'Pasaran bon dan mata wang serantau memberi reaksi positif susulan pendirian neutral Bank Negara Malaysia terhadap prospek kadar faedah.',
        correspondentLocation: 'Singapura / KL',
        publishedAgo: '45 minit lalu',
        verifiedFactPoint: 'Pasaran mata wang memberi reaksi stabil terhadap keputusan MPC.',
      },
      {
        id: 'src-bnm-rtm',
        agency: 'Berita RTM',
        domain: 'berita.rtm.gov.my',
        url: 'https://berita.rtm.gov.my',
        headline: 'BNM perkukuh kestabilan harga melalui pengekalan OPR 3.00 peratus',
        summary:
          'Penekanan diberikan kepada pemantauan harga komoditi global serta pengukuhan aliran pelaburan langsung asing ke Malaysia.',
        correspondentLocation: 'Putrajaya',
        publishedAgo: '48 minit lalu',
        verifiedFactPoint: 'Tumpuan pada kestabilan harga dan pemantauan risiko global.',
      },
    ],
  },
  {
    id: 'asean-grid-tenaga',
    category: 'Serantau ASEAN',
    categoryTone: 'primary',
    timestamp: '1 jam lalu',
    verifiedCount: 4,
    headline:
      'Malaysia, Singapura & Thailand Perkukuh Grid Tenaga Hijau Rentas Sempadan ASEAN',
    summaryPoints: [
      'Menteri tenaga Malaysia, Singapura dan Thailand memeterai rangka kerja teknikal baharu bagi memperluas dagangan elektrik boleh baharu rentas sempadan.',
      'Projek sambungan grid fasa kedua dijangka meningkatkan kapasiti penghantaran tenaga solar dan hidro sehingga 1.2 gigawatt menjelang 2028.',
      'Inisiatif ini mengukuhkan peranan Malaysia sebagai hab penghantaran tenaga bersih serantau di bawah agenda Grid Kuasa ASEAN.',
    ],
    bernamaDateline: 'PUTRAJAYA, 25 Mac (Bernama) --',
    bernamaParagraphs: [
      'Malaysia, Singapura dan Thailand hari ini mencapai kata sepakat untuk memperkukuh kerjasama pembangunan Grid Kuasa ASEAN melalui pemeteraian rangka kerja teknikal dagangan elektrik hijau rentas sempadan.',
      'Projek sambungan kabel kuasa berkapasiti tinggi itu dijangka membolehkan perkongsian tenaga boleh baharu sehingga 1.2 gigawatt dengan keutamaan kepada sumber solar berskala besar dan hidro.',
      'Langkah strategik berkenaan turut membuka peluang pelaburan baharu dalam teknologi penyimpanan tenaga bateri serta mempercepat sasaran pelepasan karbon sifar bersih di rantau Asia Tenggara.',
    ],
    consensusNotes: [
      'Angka sasaran kapasiti 1.2 gigawatt disahkan dalam kenyataan bersama kementerian tenaga tiga negara.',
      'Perjanjian ini merupakan kesinambungan projek integrasi kuasa Laos-Thailand-Malaysia-Singapura (LTMS-PIP).',
    ],
    sources: [
      {
        id: 'src-asean-bernama',
        agency: 'BERNAMA',
        domain: 'bernama.com',
        url: 'https://bernama.com',
        headline: 'Tiga negara ASEAN perluas rangka kerja Grid Kuasa tenaga bersih',
        summary:
          'Rangka kerja teknikal baharu menetapkan piawaian tarif penghantaran serta keselamatan bekalan elektrik serantau.',
        correspondentLocation: 'Putrajaya',
        publishedAgo: '1 jam lalu',
        verifiedFactPoint: 'Piawaian tarif penghantaran rentas sempadan dipersetujui.',
      },
      {
        id: 'src-asean-cna',
        agency: 'CNA',
        domain: 'channelnewsasia.com',
        url: 'https://channelnewsasia.com',
        headline: 'Singapore, Malaysia, Thailand advance cross-border green electricity link',
        summary:
          'Sambungan baharu bakal menyokong keperluan tenaga bersih sektor perindustrian dan pusat data berkapasiti tinggi.',
        correspondentLocation: 'Singapura',
        publishedAgo: '1 jam lalu',
        verifiedFactPoint: 'Menyokong keperluan tenaga bersih industri dan pusat data.',
      },
      {
        id: 'src-asean-awani',
        agency: 'Astro Awani',
        domain: 'astroawani.com',
        url: 'https://astroawani.com',
        headline: 'Malaysia hab tenaga hijau ASEAN: Sambungan grid 1.2GW dimuktamadkan',
        summary:
          'Kementerian Peralihan Tenaga dan Transformasi Air menegaskan projek ini membuka nilai ekonomi baharu kepada syarikat utiliti tempatan.',
        correspondentLocation: 'Kuala Lumpur',
        publishedAgo: '1 jam lalu',
        verifiedFactPoint: 'Kapasiti tambahan 1.2GW dijangka beroperasi secara berfasa menjelang 2028.',
      },
      {
        id: 'src-asean-bangkokpost',
        agency: 'Bangkok Post',
        domain: 'bangkokpost.com',
        url: 'https://bangkokpost.com',
        headline: 'Thailand backs expanded ASEAN renewable grid integration',
        summary:
          'Pihak berkuasa penjanaan elektrik Thailand memulakan kajian kejuruteraan bagi peningkatan kapasiti talian penghantaran selatan.',
        correspondentLocation: 'Bangkok',
        publishedAgo: '2 jam lalu',
        verifiedFactPoint: 'Kajian kejuruteraan talian penghantaran selatan dimulakan.',
      },
    ],
  },
  {
    id: 'nadma-monsun-timur',
    category: 'Nasional',
    categoryTone: 'neutral',
    timestamp: '2 jam lalu',
    verifiedCount: 4,
    headline:
      'NADMA Aktifkan Pusat Kawalan Bencana Hadapi Luruan Monsun di Pantai Timur',
    summaryPoints: [
      'Agensi Pengurusan Bencana Negara (NADMA) mengaktifkan operasi bilik gerakan 24 jam di Kelantan, Terengganu dan Pahang susulan amaran hujan lebat berterusan.',
      'Lebih 4,800 anggota keselamatan termasuk Jabatan Bomba dan Penyelamat serta APM ditempatkan bersama aset bot penyelamat di kawasan berisiko.',
      'MetMalaysia menasihatkan penduduk di lembangan sungai utama supaya peka terhadap amaran paras air dan arahan pemindahan awal.',
    ],
    bernamaDateline: 'KOTA BHARU, 25 Mac (Bernama) --',
    bernamaParagraphs: [
      'Agensi Pengurusan Bencana Negara (NADMA) mengaktifkan pusat kawalan operasi bencana di tiga negeri Pantai Timur sebagai langkah siap siaga menghadapi luruan monsun yang membawa hujan lebat berterusan.',
      'Menurut kenyataan NADMA, seramai 4,800 anggota pelbagai agensi penyelamat bersama kelengkapan logistik termasuk bot amfibia dan helikopter telah digerakkan ke pangkalan hadapan.',
      'Orang ramai turut dinasihatkan memuat turun aplikasi amaran cuaca rasmi dan mematuhi arahan pihak berkuasa sekiranya diminta berpindah ke pusat pemindahan sementara (PPS).',
    ],
    consensusNotes: [
      'Jumlah keanggotaan 4,800 orang dan tiga negeri tumpuan disahkan dalam taklimat NADMA serta laporan agensi penyelamat.',
      'Amaran hujan lebat peringkat waspada daripada MetMalaysia dirujuk secara konsisten oleh semua bilik berita.',
    ],
    sources: [
      {
        id: 'src-nadma-rtm',
        agency: 'Berita RTM',
        domain: 'berita.rtm.gov.my',
        url: 'https://berita.rtm.gov.my',
        headline: 'NADMA tingkat tahap kesiapsiagaan hadapi luruan monsun Pantai Timur',
        summary:
          'Sebanyak 612 pusat pemindahan sementara telah diperiksa dan dilengkapkan dengan bekalan makanan asas.',
        correspondentLocation: 'Kota Bharu',
        publishedAgo: '2 jam lalu',
        verifiedFactPoint: '612 PPS di Pantai Timur siap sedia dengan bekalan asas.',
      },
      {
        id: 'src-nadma-bernama',
        agency: 'BERNAMA',
        domain: 'bernama.com',
        url: 'https://bernama.com',
        headline: '4,800 anggota penyelamat digerak ke lokasi berisiko banjir',
        summary:
          'Penyelarasan antara JBPM, PDRM, ATM dan APM dipertingkatkan bagi memastikan tindak balas pantas jika paras air meningkat.',
        correspondentLocation: 'Kuala Terengganu',
        publishedAgo: '2 jam lalu',
        verifiedFactPoint: 'Koordinasi bersepadu empat agensi penyelamat utama.',
      },
      {
        id: 'src-nadma-awani',
        agency: 'Astro Awani',
        domain: 'astroawani.com',
        url: 'https://astroawani.com',
        headline: 'MetMalaysia keluar amaran hujan berterusan di Kelantan, Terengganu, Pahang',
        summary:
          'Amaran angin kencang dan laut bergelora turut dikeluarkan kepada pengusaha bot kecil di Laut China Selatan.',
        correspondentLocation: 'Petaling Jaya',
        publishedAgo: '2 jam lalu',
        verifiedFactPoint: 'Amaran angin kencang turut terpakai di perairan Laut China Selatan.',
      },
      {
        id: 'src-nadma-bh',
        agency: 'Berita Harian',
        domain: 'bharian.com.my',
        url: 'https://bharian.com.my',
        headline: 'Penduduk kawasan rendah dinasihat pantau paras sungai secara berkala',
        summary:
          'Jabatan Pengairan dan Saliran menyediakan paparan bacaan aras air secara langsung menerusi portal info banjir.',
        correspondentLocation: 'Kuantan',
        publishedAgo: '3 jam lalu',
        verifiedFactPoint: 'Pemantauan paras sungai secara langsung melalui portal JPS.',
      },
    ],
  },
];

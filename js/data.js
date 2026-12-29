/* ==========================================================================
   Data Destinasi Wisata — Jelajah Lombok
   Seluruh foto merupakan dokumentasi asli destinasi Pulau Lombok
   (Wikimedia Commons CC-BY-SA / CC-BY) yang telah diinspeksi secara visual
   dan disimpan lokal di assets/images/ untuk keandalan pemuatan.
   ========================================================================== */

window.LOMBOK_HERO_IMAGE = 'assets/images/hero-lombok.jpg';

window.LOMBOK_CATEGORIES = [
  {
    id: 'Semua',
    label: 'Semua',
    breadcrumb: 'Semua Kategori',
    desc: 'Seluruh destinasi wisata pilihan terbaik di Pulau Lombok.'
  },
  {
    id: 'Alam',
    label: 'Alam',
    breadcrumb: 'Wisata Alam',
    desc: 'Gunung megah, pantai berpasir putih, gili tropis, dan air terjun asri.'
  },
  {
    id: 'Budaya',
    label: 'Budaya',
    breadcrumb: 'Wisata Budaya',
    desc: 'Warisan arsitektur tradisional Suku Sasak, adat istiadat, dan seni tenun.'
  },
  {
    id: 'Kuliner',
    label: 'Kuliner',
    breadcrumb: 'Wisata Kuliner',
    desc: 'Cita rasa pedas gurih khas Lombok mulai dari Ayam Taliwang, Plecing Kangkung, hingga Sate Bulayak.'
  },
  {
    id: 'Religi',
    label: 'Religi',
    breadcrumb: 'Wisata Religi',
    desc: 'Ikon spiritual dan arsitektur megah di Pulau Seribu Masjid.'
  },
  {
    id: 'Desa Wisata',
    label: 'Desa Wisata',
    breadcrumb: 'Desa Wisata',
    desc: 'Pengalaman hidup autentik di desa hijau kaki Rinjani dan sentra kriya lokal.'
  }
];

window.LOMBOK_DESTINATIONS = [
  {
    id: 'rinjani',
    name: 'Gunung Rinjani & Danau Segara Anak',
    category: 'Alam',
    featured: true,
    shortLocation: 'Sembalun, Lombok Timur',
    fullLocation: 'Kecamatan Sembalun, Kabupaten Lombok Timur, Nusa Tenggara Barat',
    ticketPrice: 'Rp 25.000',
    ticketUnit: '/org',
    ticketPriceNumeric: 25000,
    ticketDetail: 'Rp 25.000 /org (Domestik), Rp 150.000 /org (Mancanegara)',
    hours: '07.00 - 16.00 WITA (Registrasi & pendakian buka setiap hari)',
    rating: 4.9,
    reviews: 2840,
    coords: [-8.4113, 116.4573],
    excerpt:
      'Gunung berapi tertinggi kedua di Indonesia dengan kaldera megah dan danau kawah vulkanik Segara Anak berair biru jernih.',
    description:
      'Gunung Rinjani menjulang setinggi 3.726 mdpl sebagai mahkota Pulau Lombok yang menawarkan salah satu jalur pendakian paling spektakuler di Asia Tenggara. Di dalam kaldera raksasanya terhampar Danau Segara Anak berwarna biru zamrud dengan Gunung Barujari yang masih aktif di tengahnya, menyuguhkan panorama matahari terbit kelas dunia dari punggungan Plawangan Sembalun.',
    facilities: [
      'Pos registrasi e-Rinjani resmi',
      'Area camping ground Plawangan & Danau',
      'Pemandu lokal (porter & guide berlisensi)',
      'Pos medis & evakuasi TNGR',
      'Shelter peristirahatan jalur pendakian',
      'Toilet & sumber air bersih di pos awal'
    ],
    access:
      'Berjarak sekitar 3 jam perjalanan darat dari Bandara Internasional Lombok (LOP) menuju gerbang pendakian Sembalun atau Senaru. Tersedia layanan sewa kendaraan dan shuttle wisata dari Mataram maupun Senggigi.',
    bestTime: 'April hingga November (musim kemarau dengan langit cerah)',
    image: 'assets/images/rinjani-segara-anak.jpg',
    gallery: [
      {
        url: 'assets/images/rinjani-segara-anak.jpg',
        caption: 'Kaldera Gunung Rinjani dan Danau Kawah Segara Anak'
      },
      {
        url: 'assets/images/rinjani-barujari.jpg',
        caption: 'Kerucut vulkanik Gunung Barujari di tengah Danau Segara Anak'
      },
      {
        url: 'assets/images/rinjani-plawangan.jpg',
        caption: 'Area tenda pendaki di punggungan Plawangan Sembalun'
      },
      {
        url: 'assets/images/sembalun-rinjani.jpg',
        caption: 'Puncak Gunung Rinjani dilihat dari jalur pendakian Sembalun'
      }
    ]
  },
  {
    id: 'tanjung-aan',
    name: 'Pantai Tanjung Aan & Bukit Merese',
    category: 'Alam',
    featured: true,
    shortLocation: 'Pujut, Lombok Tengah',
    fullLocation: 'Desa Sengkol, Kecamatan Pujut, Kabupaten Lombok Tengah, Nusa Tenggara Barat',
    ticketPrice: 'Rp 10.000',
    ticketUnit: '/kendaraan',
    ticketPriceNumeric: 10000,
    ticketDetail: 'Rp 10.000 /kendaraan (Parkir & retribusi kawasan)',
    hours: '06.00 - 18.30 WITA (Buka setiap hari)',
    rating: 4.8,
    reviews: 3120,
    coords: [-8.9102, 116.3208],
    excerpt:
      'Teluk berair toska dengan keunikan pasir putih sehalus tepung dan butiran merica, bersebelahan dengan panorama senja Bukit Merese.',
    description:
      'Pantai Tanjung Aan di kawasan Mandalika memikat wisatawan lewat dua garis teluk melengkung berair biru jernih dan tekstur pasir unik menyerupai butiran merica. Hanya beberapa menit berjalan kaki ke arah barat, Bukit Merese menyajikan hamparan padang hijau menghadap langsung ke Samudra Hindia—titik terbaik di Lombok Selatan untuk menyaksikan matahari terbenam.',
    facilities: [
      'Area parkir luas mobil & motor',
      'Gazebo & berugak pinggir pantai',
      'Warung kuliner laut & kelapa muda',
      'Penyewaan papan selancar & kano',
      'Kamar bilas & toilet umum',
      'Jalur trekking ringan ke puncak Bukit Merese'
    ],
    access:
      'Hanya sekitar 35 menit berkendara dari Bandara Internasional Lombok melalui Jalan Bypass Mandalika yang mulus dan terhubung langsung ke kawasan Kuta Mandalika.',
    bestTime: 'Pagi hari untuk berenang dan pukul 16.30 - 18.15 WITA untuk sunset di Bukit Merese',
    image: 'assets/images/tanjung-aan-merese.jpg',
    gallery: [
      {
        url: 'assets/images/tanjung-aan-merese.jpg',
        caption: 'Teluk biru jernih Pantai Tanjung Aan dilihat dari perbukitan Bukit Merese'
      },
      {
        url: 'assets/images/tanjung-aan-pasir.jpg',
        caption: 'Hamparan pasir putih Pantai Tanjung Aan berlatar Bukit Merese'
      }
    ]
  },
  {
    id: 'gili-trawangan',
    name: 'Gili Trawangan & Gili Meno',
    category: 'Alam',
    featured: true,
    shortLocation: 'Pemenang, Lombok Utara',
    fullLocation: 'Desa Gili Indah, Kecamatan Pemenang, Kabupaten Lombok Utara, Nusa Tenggara Barat',
    ticketPrice: 'Rp 23.000',
    ticketUnit: '/org',
    ticketPriceNumeric: 23000,
    ticketDetail: 'Rp 23.000 /org (Kapal publik Pelabuhan Bangsal), Rp 85.000 /org (Fast boat)',
    hours: '07.00 - 17.00 WITA (Jadwal penyeberangan reguler setiap hari)',
    rating: 4.9,
    reviews: 4510,
    coords: [-8.3483, 116.0384],
    excerpt:
      'Gugusan pulau tropis bebas kendaraan bermotor dengan taman terumbu karang, penyu hijau, dan pantai pasir putih jernih.',
    description:
      'Gili Trawangan dan Gili Meno adalah surga bahari paling terkenal di Lombok Utara yang mempertahankan suasana bebas kendaraan bermotor—mobilitas pulau hanya menggunakan sepeda dan cidomo tradisional. Perairan sejernih kristal di sekelilingnya menjadi rumah bagi penyu hijau, patung bawah laut Gili Meno, serta terumbu karang warna-warni yang mudah dijangkau dengan snorkeling.',
    facilities: [
      'Penyewaan sepeda & transportasi cidomo',
      'Pusat snorkeling & diving bersertifikat PADI',
      'Dermaga penyeberangan & pos informasi wisata',
      'Penginapan tepi pantai & beach club',
      'Klinik medis & ATM center',
      'Pasar malam kuliner laut Gili Trawangan'
    ],
    access:
      'Dari Kota Mataram menuju Pelabuhan Bangsal sekitar 1 jam perjalanan melalui jalur pesisir Senggigi atau Hutan Pusuk, dilanjutkan penyeberangan perahu 15 - 30 menit.',
    bestTime: 'Mei hingga Oktober saat ombak tenang dan visibilitas bawah laut optimal',
    image: 'assets/images/gili-trawangan.jpg',
    gallery: [
      {
        url: 'assets/images/gili-trawangan.jpg',
        caption: 'Pesisir Gili Trawangan dengan perahu cadik tradisional dan air toska'
      },
      {
        url: 'assets/images/gili-meno.jpg',
        caption: 'Garis pantai pasir putih yang tenang di pesisir barat Gili Meno'
      },
      {
        url: 'assets/images/hero-lombok.jpg',
        caption: 'Panorama Pulau Lombok dan Gunung Rinjani dilihat dari perairan Gili Meno'
      }
    ]
  },
  {
    id: 'sendang-gile',
    name: 'Air Terjun Sendang Gile & Tiu Kelep',
    category: 'Alam',
    featured: false,
    shortLocation: 'Bayan, Lombok Utara',
    fullLocation: 'Desa Senaru, Kecamatan Bayan, Kabupaten Lombok Utara, Nusa Tenggara Barat',
    ticketPrice: 'Rp 20.000',
    ticketUnit: '/org',
    ticketPriceNumeric: 20000,
    ticketDetail: 'Rp 20.000 /org (Domestik), Rp 50.000 /org (Mancanegara)',
    hours: '07.00 - 17.00 WITA (Buka setiap hari)',
    rating: 4.8,
    reviews: 1930,
    coords: [-8.3036, 116.4071],
    excerpt:
      'Dua air terjun bertingkat di kaki hutan hujan tropis Rinjani dengan udara sejuk, kolam alami jernih, dan tebing hijau asri.',
    description:
      'Tersembunyi di lembah hijau Desa Senaru pada ketinggian 600 mdpl, Air Terjun Sendang Gile menyambut pengunjung setelah menuruni tangga rindang selama 15 menit. Melanjutkan trekking ringan menyusuri sungai berbatu dan hutan tropis selama 30 menit, Anda akan disuguhi tirai air raksasa Tiu Kelep setinggi 45 meter dengan kabut sejuk yang menyegarkan.',
    facilities: [
      'Jalur tangga batu & pegangan aman',
      'Jasa pemandu lokal Desa Senaru',
      'Ruang ganti & toilet umum',
      'Warung kopi & makanan lokal di pintu masuk',
      'Area parkir kendaraan wisata',
      'Spot foto jembatan hutan tropis'
    ],
    access:
      'Berjarak sekitar 2,5 jam dari Kota Mataram menuju Desa Senaru di kaki utara Gunung Rinjani dengan jalan beraspal yang dapat dilalui kendaraan roda empat.',
    bestTime: 'Pukul 08.00 - 11.30 WITA saat cahaya matahari menembus kabut air terjun',
    image: 'assets/images/tiu-kelep.jpg',
    gallery: [
      {
        url: 'assets/images/tiu-kelep.jpg',
        caption: 'Tirai Air Terjun Tiu Kelep yang dikelilingi hutan tropis rimbun Senaru'
      },
      {
        url: 'assets/images/sendang-gile.jpg',
        caption: 'Aliran Air Terjun Sendang Gile bertingkat di kaki Gunung Rinjani'
      }
    ]
  },
  {
    id: 'desa-sade',
    name: 'Desa Adat Sade Rambitan',
    category: 'Budaya',
    featured: false,
    shortLocation: 'Rembitan, Pujut',
    fullLocation: 'Desa Rembitan, Kecamatan Pujut, Kabupaten Lombok Tengah, Nusa Tenggara Barat',
    ticketPrice: 'Rp 15.000',
    ticketUnit: '/org',
    ticketPriceNumeric: 15000,
    ticketDetail: 'Rp 15.000 /org (Donasi pelestarian adat & pemandu lokal)',
    hours: '08.00 - 17.30 WITA (Buka setiap hari)',
    rating: 4.7,
    reviews: 2180,
    coords: [-8.8394, 116.2921],
    excerpt:
      'Perkampungan asli Suku Sasak dengan rumah beratap alang-alang Bale Tani, tradisi tenun ikat, dan pertunjukan gendang beleq.',
    description:
      'Desa Adat Sade merupakan salah satu permukiman Suku Sasak paling autentik yang telah dihuni selama 15 generasi. Pengunjung dapat menyusuri lorong-lorong sempit di antara rumah tradisional Bale Tani berdinding anyaman bambu dan beratap alang-alang, menyaksikan langsung proses menenun kain songket dengan alat gedogan, hingga menikmati atraksi Tari Peresean.',
    facilities: [
      'Pemandu lokal warga adat Sasak',
      'Galeri & sanggar tenun songket tradisional',
      'Panggung pertunjukan Gendang Beleq & Peresean',
      'Area parkir bus & kendaraan pribadi',
      'Toilet umum & mushola kawasan',
      'Pusat cendera mata khas Lombok'
    ],
    access:
      'Terletak tepat di pinggir jalan utama Praya - Kuta Mandalika, hanya 20 menit dari Bandara Internasional Lombok dan 15 menit dari Pantai Kuta.',
    bestTime: 'Pagi hingga sore hari untuk melihat aktivitas menenun warga setempat',
    image: 'assets/images/desa-sade.jpg',
    gallery: [
      {
        url: 'assets/images/desa-sade.jpg',
        caption: 'Lorong Desa Adat Sade dengan aktivitas menenun tradisional Suku Sasak'
      },
      {
        url: 'assets/images/sade-houses.jpg',
        caption: 'Arsitektur rumah adat Bale Tani berdinding anyaman bambu dan atap alang-alang'
      },
      {
        url: 'assets/images/tenun-lombok.jpg',
        caption: 'Koleksi kain tenun ikat dan songket karya pengrajin Lombok'
      }
    ]
  },
  {
    id: 'bukit-selong',
    name: 'Bukit Selong Sembalun',
    category: 'Alam',
    featured: false,
    shortLocation: 'Sembalun, Lombok Timur',
    fullLocation: 'Desa Sembalun Lawang, Kecamatan Sembalun, Kabupaten Lombok Timur, Nusa Tenggara Barat',
    ticketPrice: 'Rp 10.000',
    ticketUnit: '/org',
    ticketPriceNumeric: 10000,
    ticketDetail: 'Rp 10.000 /org (Tiket masuk area pandang & parkir)',
    hours: '05.30 - 18.00 WITA (Buka setiap hari)',
    rating: 4.8,
    reviews: 1640,
    coords: [-8.3596, 116.5357],
    excerpt:
      'Gardu pandang populer di dataran tinggi Sembalun dengan mozaik petak sawah warna-warni berlatar dinding megah Rinjani.',
    description:
      'Bukit Selong menyuguhkan lukisan alam paling fotogenik di dataran tinggi Sembalun: petak-petak lahan pertanian bawang putih, stroberi, dan padi yang tersusun rapi seperti permadani warna-warni, dikelilingi barisan perbukitan hijau serta latar belakang puncak Gunung Rinjani. Jalur naik yang singkat menjadikannya destinasi ramah keluarga.',
    facilities: [
      'Gardu pandang bambu & dek foto panorama',
      'Kafe kopi Sembalun & kedai sarapan hangat',
      'Area parkir kendaraan di kaki bukit',
      'Akses dekat rumah adat Bale Beleq Sembalun',
      'Toilet & mushola',
      'Kebun petik stroberi di sekitar kawasan'
    ],
    access:
      'Berlokasi di Desa Sembalun Lawang, sekitar 2,5 - 3 jam dari Kota Mataram melalui rute Pusuk Sembalun dengan panorama lembah pegunungan.',
    bestTime: 'Pukul 05.45 - 08.00 WITA untuk melihat kabut pagi dan cahaya emas matahari terbit',
    image: 'assets/images/bukit-selong.jpg',
    gallery: [
      {
        url: 'assets/images/bukit-selong.jpg',
        caption: 'Mozaik petak sawah Sembalun berlatar perbukitan hijau dari puncak Bukit Selong'
      },
      {
        url: 'assets/images/selong-desa.jpg',
        caption: 'Deretan rumah adat Bale Beleq di kaki Bukit Selong Sembalun'
      },
      {
        url: 'assets/images/sembalun-rinjani.jpg',
        caption: 'Pemandangan Gunung Rinjani yang menjulang dari lembah Sembalun'
      }
    ]
  },
  {
    id: 'kuliner-taliwang',
    name: 'Sentra Kuliner Ayam Taliwang & Sate Bulayak',
    category: 'Kuliner',
    featured: false,
    shortLocation: 'Cakranegara, Kota Mataram',
    fullLocation: 'Jalan Pelikan & Cakranegara, Kota Mataram, Nusa Tenggara Barat',
    ticketPrice: 'Rp 35.000',
    ticketUnit: '/porsi',
    ticketPriceNumeric: 35000,
    ticketDetail: 'Estimasi menu Rp 25.000 - Rp 65.000 /porsi (Masuk kawasan gratis)',
    hours: '10.00 - 22.00 WITA (Buka setiap hari)',
    rating: 4.9,
    reviews: 2490,
    coords: [-8.5892, 116.1264],
    excerpt:
      'Pusat gastronomi khas Lombok dengan Sate Bulayak bumbu rempah, Plecing Kangkung segar, dan Ayam Bakar Taliwang legendaris.',
    description:
      'Belum lengkap menjelajah Lombok tanpa mencicipi Ayam Taliwang legendaris yang dibakar di atas arang dengan olesan bumbu cabai keriting, terasi Lombok, dan santan gurih. Disajikan bersama Plecing Kangkung air yang renyah bertabur kacang goreng serta Sate Bulayak khas Sasak yang gurih pedas, sentra kuliner Mataram ini menjadi persinggahan wajib pecinta rasa Nusantara.',
    facilities: [
      'Ruang makan lesehan & meja keluarga ber-AC',
      'Area parkir luas untuk mobil & rombongan',
      'Mushola & toilet bersih',
      'Pilihan tingkat kepedasan sesuai selera',
      'Gerai oleh-oleh sambal & terasi khas Lombok',
      'Pembayaran tunai & QRIS'
    ],
    access:
      'Berada di jantung Kota Mataram, sekitar 45 menit dari Bandara Internasional Lombok dan 20 menit dari kawasan wisata Pantai Senggigi.',
    bestTime: 'Jam makan siang (12.00 - 14.00) atau makan malam (18.30 - 21.00 WITA)',
    image: 'assets/images/sate-bulayak.jpg',
    gallery: [
      {
        url: 'assets/images/sate-bulayak.jpg',
        caption: 'Sate Bulayak khas Lombok disajikan di atas daun pisang dengan lontong bulayak'
      },
      {
        url: 'assets/images/plecing-kangkung.jpg',
        caption: 'Plecing Kangkung Lombok dengan sambal tomat terasi, tauge, dan kacang goreng'
      },
      {
        url: 'assets/images/ayam-taliwang.jpg',
        caption: 'Ayam Bakar khas Taliwang berbumbu rempah pedas gurih'
      }
    ]
  },
  {
    id: 'islamic-center',
    name: 'Masjid Hubbul Wathan Islamic Center NTB',
    category: 'Religi',
    featured: false,
    shortLocation: 'Selaparang, Kota Mataram',
    fullLocation: 'Jl. Udayana, Kelurahan Gomong, Kecamatan Selaparang, Kota Mataram, NTB',
    ticketPrice: 'Gratis',
    ticketUnit: '/org',
    ticketPriceNumeric: 0,
    ticketDetail: 'Gratis untuk ibadah & kunjungan (Tiket Menara Asmaul Husna Rp 10.000 /org)',
    hours: '04.30 - 21.30 WITA (Menara pandang 09.00 - 17.00 WITA)',
    rating: 4.9,
    reviews: 3340,
    coords: [-8.5798, 116.1003],
    excerpt:
      'Ikon megah Pulau Seribu Masjid dengan kubah bermotif batik Sasambo dan menara Asmaul Husna setinggi 99 meter.',
    description:
      'Masjid Raya Hubbul Wathan Islamic Center NTB berdiri megah di pusat Kota Mataram sebagai simbol keindahan arsitektur Islam modern berpadu kearifan lokal Nusa Tenggara Barat. Kubah utamanya dihiasi motif batik Sasambo berwarna emas-hijau, sementara Menara Asmaul Husna setinggi 99 meter menawarkan panorama 360 derajat Kota Mataram hingga garis pantai barat Lombok.',
    facilities: [
      'Ruang ibadah utama berkapasitas ribuan jamaah',
      'Lift & dek observasi Menara 99 meter',
      'Perpustakaan & galeri kaligrafi Islam',
      'Taman plaza & area wudhu modern',
      'Penyediaan busana sopan bagi wisatawan',
      'Area parkir bawah tanah luas'
    ],
    access:
      'Terletak strategis di persimpangan Jalan Udayana dan Jalan Langko, mudah dijangkau dari seluruh penjuru Kota Mataram.',
    bestTime: 'Sore menjelang senja saat lampu-lampu kubah mulai menyala indah',
    image: 'assets/images/islamic-center-ntb.jpg',
    gallery: [
      {
        url: 'assets/images/islamic-center-ntb.jpg',
        caption: 'Kemegahan Masjid Raya Hubbul Wathan Islamic Center NTB di Kota Mataram'
      },
      {
        url: 'assets/images/islamic-center-detail.jpg',
        caption: 'Detail kubah bermotif batik Sasambo dan menara ikonik Pulau Seribu Masjid'
      }
    ]
  },
  {
    id: 'desa-tetebatu',
    name: 'Desa Wisata Tetebatu & Tenun Sukarara',
    category: 'Desa Wisata',
    featured: false,
    shortLocation: 'Sikur, Lombok Timur',
    fullLocation: 'Desa Tetebatu, Kecamatan Sikur, Kabupaten Lombok Timur, Nusa Tenggara Barat',
    ticketPrice: 'Rp 15.000',
    ticketUnit: '/org',
    ticketPriceNumeric: 15000,
    ticketDetail: 'Rp 15.000 /org (Tiket kawasan desa wisata; paket tur lokal mulai Rp 100.000)',
    hours: '07.00 - 17.30 WITA (Buka setiap hari)',
    rating: 4.8,
    reviews: 1290,
    coords: [-8.5326, 116.4194],
    excerpt:
      'Desa wisata peraih nominasi UNWTO dengan hamparan terasering sawah selatan Rinjani, hutan konservasi, dan wisata edukasi tenun.',
    description:
      'Berada di lereng selatan Gunung Rinjani, Desa Wisata Tetebatu dijuluki sebagai "Ubud-nya Lombok" berkat ketenangan persawahan terasering, kebun rempah, dan keramahan penduduknya. Wisatawan dapat mengikuti kelas memasak masakan Sasak, menyusuri pematang sawah berlatar puncak Rinjani, hingga belajar proses menenun kain tradisional bersama pengrajin lokal.',
    facilities: [
      'Homestay & eco-lodge bernuansa sawah',
      'Jalur trekking sawah & hutan konservasi',
      'Workshop memasak & sanggar tenun tradisional',
      'Warung kopi luwak & kebun rempah organik',
      'Pemandu wisata desa bersertifikat',
      'Area parkir & balai informasi Pokdarwis'
    ],
    access:
      'Sekitar 1 jam 15 menit berkendara dari Bandara Internasional Lombok ke arah timur laut melewati Praya dan Kotaraja.',
    bestTime: 'Pukul 07.00 - 10.30 WITA saat puncak Rinjani terlihat bersih dari teras sawah',
    image: 'assets/images/tetebatu-sawah.jpg',
    gallery: [
      {
        url: 'assets/images/tetebatu-sawah.jpg',
        caption: 'Persawahan terasering Desa Wisata Tetebatu berlatar siluet Gunung Rinjani'
      },
      {
        url: 'assets/images/tenun-lombok.jpg',
        caption: 'Kerajinan kain tenun ikat dan songket tradisional khas Lombok'
      },
      {
        url: 'assets/images/selong-desa.jpg',
        caption: 'Suasana perkampungan tradisional yang asri di kawasan Lombok Timur'
      }
    ]
  }
];

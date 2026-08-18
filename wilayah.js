/**
 * wilayah.js
 * Database Kabupaten/Kota Seluruh Indonesia
 *
 * Sumber  : BIG / Permendagri No. 72 Tahun 2019
 *           UU DOB Papua No. 14–19/2022 (6 provinsi Papua)
 * Isi     : 38 provinsi · 416 kabupaten · 98 kota = 514 daerah otonom
 * Format  : Array of { g: <nama provinsi>, i: [<nama kab/kota>, ...] }
 *
 * Keterangan kolom:
 *   g  = nama provinsi (group label di dropdown)
 *   i  = array nama kabupaten/kota dalam provinsi tersebut
 *
 * Catatan khusus:
 *   - Manokwari adalah ibu kota Kabupaten Manokwari, BUKAN kota otonom.
 *   - Papua Barat Daya adalah DOB dari UU No. 29/2022.
 *   - Kota Jakarta (5 kota) adalah kota administrasi di bawah Pemprov DKI,
 *     bukan kota otonom, namun dicantumkan untuk kemudahan pencarian wilayah.
 *
 * Pembaruan terakhir: 2026
 */

/* global */ var WILAYAH_DATA = [

  // ════════════════════════════════
  // SUMATERA
  // ════════════════════════════════
  {g:"Aceh", i:[
    "Kabupaten Aceh Barat","Kabupaten Aceh Barat Daya","Kabupaten Aceh Besar",
    "Kabupaten Aceh Jaya","Kabupaten Aceh Selatan","Kabupaten Aceh Singkil",
    "Kabupaten Aceh Tamiang","Kabupaten Aceh Tengah","Kabupaten Aceh Tenggara",
    "Kabupaten Aceh Timur","Kabupaten Aceh Utara","Kabupaten Bener Meriah",
    "Kabupaten Bireuen","Kabupaten Gayo Lues","Kabupaten Nagan Raya",
    "Kabupaten Pidie","Kabupaten Pidie Jaya","Kabupaten Simeulue",
    "Kota Banda Aceh","Kota Langsa","Kota Lhokseumawe","Kota Sabang","Kota Subulussalam"
  ]},
  {g:"Sumatera Utara", i:[
    "Kabupaten Asahan","Kabupaten Batu Bara","Kabupaten Dairi",
    "Kabupaten Deli Serdang","Kabupaten Humbang Hasundutan","Kabupaten Karo",
    "Kabupaten Labuhanbatu","Kabupaten Labuhanbatu Selatan","Kabupaten Labuhanbatu Utara",
    "Kabupaten Langkat","Kabupaten Mandailing Natal","Kabupaten Nias",
    "Kabupaten Nias Barat","Kabupaten Nias Selatan","Kabupaten Nias Utara",
    "Kabupaten Padang Lawas","Kabupaten Padang Lawas Utara","Kabupaten Pakpak Bharat",
    "Kabupaten Samosir","Kabupaten Serdang Bedagai","Kabupaten Simalungun",
    "Kabupaten Tapanuli Selatan","Kabupaten Tapanuli Tengah","Kabupaten Tapanuli Utara",
    "Kabupaten Toba",
    "Kota Binjai","Kota Gunungsitoli","Kota Medan","Kota Padangsidimpuan",
    "Kota Pematangsiantar","Kota Sibolga","Kota Tanjungbalai","Kota Tebing Tinggi"
  ]},
  {g:"Sumatera Barat", i:[
    "Kabupaten Agam","Kabupaten Dharmasraya","Kabupaten Kepulauan Mentawai",
    "Kabupaten Lima Puluh Kota","Kabupaten Padang Pariaman","Kabupaten Pasaman",
    "Kabupaten Pasaman Barat","Kabupaten Pesisir Selatan","Kabupaten Sijunjung",
    "Kabupaten Solok","Kabupaten Solok Selatan","Kabupaten Tanah Datar",
    "Kota Bukittinggi","Kota Padang","Kota Padang Panjang","Kota Pariaman",
    "Kota Payakumbuh","Kota Sawahlunto","Kota Solok"
  ]},
  {g:"Riau", i:[
    "Kabupaten Bengkalis","Kabupaten Indragiri Hilir","Kabupaten Indragiri Hulu",
    "Kabupaten Kampar","Kabupaten Kepulauan Meranti","Kabupaten Kuantan Singingi",
    "Kabupaten Pelalawan","Kabupaten Rokan Hilir","Kabupaten Rokan Hulu",
    "Kabupaten Siak",
    "Kota Dumai","Kota Pekanbaru"
  ]},
  {g:"Kepulauan Riau", i:[
    "Kabupaten Bintan","Kabupaten Karimun","Kabupaten Kepulauan Anambas",
    "Kabupaten Lingga","Kabupaten Natuna",
    "Kota Batam","Kota Tanjungpinang"
  ]},
  {g:"Jambi", i:[
    "Kabupaten Batanghari","Kabupaten Bungo","Kabupaten Kerinci",
    "Kabupaten Merangin","Kabupaten Muaro Jambi","Kabupaten Sarolangun",
    "Kabupaten Tanjung Jabung Barat","Kabupaten Tanjung Jabung Timur","Kabupaten Tebo",
    "Kota Jambi","Kota Sungai Penuh"
  ]},
  {g:"Sumatera Selatan", i:[
    "Kabupaten Banyuasin","Kabupaten Empat Lawang","Kabupaten Lahat",
    "Kabupaten Muara Enim","Kabupaten Musi Banyuasin","Kabupaten Musi Rawas",
    "Kabupaten Musi Rawas Utara","Kabupaten Ogan Ilir","Kabupaten Ogan Komering Ilir",
    "Kabupaten Ogan Komering Ulu","Kabupaten Ogan Komering Ulu Selatan",
    "Kabupaten Ogan Komering Ulu Timur","Kabupaten Penukal Abab Lematang Ilir",
    "Kota Lubuklinggau","Kota Pagar Alam","Kota Palembang","Kota Prabumulih"
  ]},
  {g:"Bengkulu", i:[
    "Kabupaten Bengkulu Selatan","Kabupaten Bengkulu Tengah","Kabupaten Bengkulu Utara",
    "Kabupaten Kaur","Kabupaten Kepahiang","Kabupaten Lebong",
    "Kabupaten Mukomuko","Kabupaten Rejang Lebong","Kabupaten Seluma",
    "Kota Bengkulu"
  ]},
  {g:"Lampung", i:[
    "Kabupaten Lampung Barat","Kabupaten Lampung Selatan","Kabupaten Lampung Tengah",
    "Kabupaten Lampung Timur","Kabupaten Lampung Utara","Kabupaten Mesuji",
    "Kabupaten Pesawaran","Kabupaten Pesisir Barat","Kabupaten Pringsewu",
    "Kabupaten Tanggamus","Kabupaten Tulang Bawang","Kabupaten Tulang Bawang Barat",
    "Kabupaten Way Kanan",
    "Kota Bandar Lampung","Kota Metro"
  ]},
  {g:"Kepulauan Bangka Belitung", i:[
    "Kabupaten Bangka","Kabupaten Bangka Barat","Kabupaten Bangka Selatan",
    "Kabupaten Bangka Tengah","Kabupaten Belitung","Kabupaten Belitung Timur",
    "Kota Pangkalpinang"
  ]},

  // ════════════════════════════════
  // JAWA
  // ════════════════════════════════
  {g:"DKI Jakarta", i:[
    "Kabupaten Kepulauan Seribu",
    "Kota Jakarta Barat","Kota Jakarta Pusat","Kota Jakarta Selatan",
    "Kota Jakarta Timur","Kota Jakarta Utara"
  ]},
  {g:"Jawa Barat", i:[
    "Kabupaten Bandung","Kabupaten Bandung Barat","Kabupaten Bekasi",
    "Kabupaten Bogor","Kabupaten Ciamis","Kabupaten Cianjur",
    "Kabupaten Cirebon","Kabupaten Garut","Kabupaten Indramayu",
    "Kabupaten Karawang","Kabupaten Kuningan","Kabupaten Majalengka",
    "Kabupaten Pangandaran","Kabupaten Purwakarta","Kabupaten Subang",
    "Kabupaten Sukabumi","Kabupaten Sumedang","Kabupaten Tasikmalaya",
    "Kota Bandung","Kota Banjar","Kota Bekasi","Kota Bogor",
    "Kota Cimahi","Kota Cirebon","Kota Depok","Kota Sukabumi","Kota Tasikmalaya"
  ]},
  {g:"Banten", i:[
    "Kabupaten Lebak","Kabupaten Pandeglang","Kabupaten Serang","Kabupaten Tangerang",
    "Kota Cilegon","Kota Serang","Kota Tangerang","Kota Tangerang Selatan"
  ]},
  {g:"Jawa Tengah", i:[
    "Kabupaten Banjarnegara","Kabupaten Banyumas","Kabupaten Batang",
    "Kabupaten Blora","Kabupaten Boyolali","Kabupaten Brebes",
    "Kabupaten Cilacap","Kabupaten Demak","Kabupaten Grobogan",
    "Kabupaten Jepara","Kabupaten Karanganyar","Kabupaten Kebumen",
    "Kabupaten Kendal","Kabupaten Klaten","Kabupaten Kudus",
    "Kabupaten Magelang","Kabupaten Pati","Kabupaten Pekalongan",
    "Kabupaten Pemalang","Kabupaten Purbalingga","Kabupaten Purworejo",
    "Kabupaten Rembang","Kabupaten Semarang","Kabupaten Sragen",
    "Kabupaten Sukoharjo","Kabupaten Tegal","Kabupaten Temanggung",
    "Kabupaten Wonogiri","Kabupaten Wonosobo",
    "Kota Magelang","Kota Pekalongan","Kota Salatiga",
    "Kota Semarang","Kota Surakarta","Kota Tegal"
  ]},
  {g:"DI Yogyakarta", i:[
    "Kabupaten Bantul","Kabupaten Gunungkidul","Kabupaten Kulon Progo",
    "Kabupaten Sleman",
    "Kota Yogyakarta"
  ]},
  {g:"Jawa Timur", i:[
    "Kabupaten Bangkalan","Kabupaten Banyuwangi","Kabupaten Blitar",
    "Kabupaten Bojonegoro","Kabupaten Bondowoso","Kabupaten Gresik",
    "Kabupaten Jember","Kabupaten Jombang","Kabupaten Kediri",
    "Kabupaten Lamongan","Kabupaten Lumajang","Kabupaten Madiun",
    "Kabupaten Magetan","Kabupaten Malang","Kabupaten Mojokerto",
    "Kabupaten Nganjuk","Kabupaten Ngawi","Kabupaten Pacitan",
    "Kabupaten Pamekasan","Kabupaten Pasuruan","Kabupaten Ponorogo",
    "Kabupaten Probolinggo","Kabupaten Sampang","Kabupaten Sidoarjo",
    "Kabupaten Situbondo","Kabupaten Sumenep","Kabupaten Trenggalek",
    "Kabupaten Tuban","Kabupaten Tulungagung",
    "Kota Batu","Kota Blitar","Kota Kediri","Kota Madiun",
    "Kota Malang","Kota Mojokerto","Kota Pasuruan","Kota Probolinggo","Kota Surabaya"
  ]},

  // ════════════════════════════════
  // BALI & NUSA TENGGARA
  // ════════════════════════════════
  {g:"Bali", i:[
    "Kabupaten Badung","Kabupaten Bangli","Kabupaten Buleleng",
    "Kabupaten Gianyar","Kabupaten Jembrana","Kabupaten Karangasem",
    "Kabupaten Klungkung","Kabupaten Tabanan",
    "Kota Denpasar"
  ]},
  {g:"Nusa Tenggara Barat", i:[
    "Kabupaten Bima","Kabupaten Dompu","Kabupaten Lombok Barat",
    "Kabupaten Lombok Tengah","Kabupaten Lombok Timur","Kabupaten Lombok Utara",
    "Kabupaten Sumbawa","Kabupaten Sumbawa Barat",
    "Kota Bima","Kota Mataram"
  ]},
  {g:"Nusa Tenggara Timur", i:[
    "Kabupaten Alor","Kabupaten Belu","Kabupaten Ende",
    "Kabupaten Flores Timur","Kabupaten Kupang","Kabupaten Lembata",
    "Kabupaten Malaka","Kabupaten Manggarai","Kabupaten Manggarai Barat",
    "Kabupaten Manggarai Timur","Kabupaten Nagekeo","Kabupaten Ngada",
    "Kabupaten Rote Ndao","Kabupaten Sabu Raijua","Kabupaten Sikka",
    "Kabupaten Sumba Barat","Kabupaten Sumba Barat Daya","Kabupaten Sumba Tengah",
    "Kabupaten Sumba Timur","Kabupaten Timor Tengah Selatan","Kabupaten Timor Tengah Utara",
    "Kota Kupang"
  ]},

  // ════════════════════════════════
  // KALIMANTAN
  // ════════════════════════════════
  {g:"Kalimantan Barat", i:[
    "Kabupaten Bengkayang","Kabupaten Kapuas Hulu","Kabupaten Kayong Utara",
    "Kabupaten Ketapang","Kabupaten Kubu Raya","Kabupaten Landak",
    "Kabupaten Melawi","Kabupaten Mempawah","Kabupaten Sambas",
    "Kabupaten Sanggau","Kabupaten Sekadau","Kabupaten Sintang",
    "Kota Pontianak","Kota Singkawang"
  ]},
  {g:"Kalimantan Tengah", i:[
    "Kabupaten Barito Selatan","Kabupaten Barito Timur","Kabupaten Barito Utara",
    "Kabupaten Gunung Mas","Kabupaten Kapuas","Kabupaten Katingan",
    "Kabupaten Kotawaringin Barat","Kabupaten Kotawaringin Timur","Kabupaten Lamandau",
    "Kabupaten Murung Raya","Kabupaten Pulang Pisau","Kabupaten Seruyan",
    "Kabupaten Sukamara",
    "Kota Palangka Raya"
  ]},
  {g:"Kalimantan Selatan", i:[
    "Kabupaten Balangan","Kabupaten Banjar","Kabupaten Barito Kuala",
    "Kabupaten Hulu Sungai Selatan","Kabupaten Hulu Sungai Tengah","Kabupaten Hulu Sungai Utara",
    "Kabupaten Kotabaru","Kabupaten Tabalong","Kabupaten Tanah Bumbu",
    "Kabupaten Tanah Laut","Kabupaten Tapin",
    "Kota Banjarbaru","Kota Banjarmasin"
  ]},
  {g:"Kalimantan Timur", i:[
    "Kabupaten Berau","Kabupaten Kutai Barat","Kabupaten Kutai Kartanegara",
    "Kabupaten Kutai Timur","Kabupaten Mahakam Ulu","Kabupaten Paser",
    "Kabupaten Penajam Paser Utara",
    "Kota Balikpapan","Kota Bontang","Kota Samarinda"
  ]},
  {g:"Kalimantan Utara", i:[
    "Kabupaten Bulungan","Kabupaten Malinau","Kabupaten Nunukan",
    "Kabupaten Tana Tidung",
    "Kota Tarakan"
  ]},

  // ════════════════════════════════
  // SULAWESI
  // ════════════════════════════════
  {g:"Sulawesi Utara", i:[
    "Kabupaten Bolaang Mongondow","Kabupaten Bolaang Mongondow Selatan",
    "Kabupaten Bolaang Mongondow Timur","Kabupaten Bolaang Mongondow Utara",
    "Kabupaten Kepulauan Sangihe","Kabupaten Kepulauan Siau Tagulandang Biaro",
    "Kabupaten Kepulauan Talaud","Kabupaten Minahasa","Kabupaten Minahasa Selatan",
    "Kabupaten Minahasa Tenggara","Kabupaten Minahasa Utara",
    "Kota Bitung","Kota Kotamobagu","Kota Manado","Kota Tomohon"
  ]},
  {g:"Gorontalo", i:[
    "Kabupaten Boalemo","Kabupaten Bone Bolango","Kabupaten Gorontalo",
    "Kabupaten Gorontalo Utara","Kabupaten Pohuwato",
    "Kota Gorontalo"
  ]},
  {g:"Sulawesi Tengah", i:[
    "Kabupaten Banggai","Kabupaten Banggai Kepulauan","Kabupaten Banggai Laut",
    "Kabupaten Buol","Kabupaten Donggala","Kabupaten Morowali",
    "Kabupaten Morowali Utara","Kabupaten Parigi Moutong","Kabupaten Poso",
    "Kabupaten Sigi","Kabupaten Tojo Una-Una","Kabupaten Tolitoli",
    "Kota Palu"
  ]},
  {g:"Sulawesi Barat", i:[
    "Kabupaten Majene","Kabupaten Mamasa","Kabupaten Mamuju",
    "Kabupaten Mamuju Tengah","Kabupaten Pasangkayu","Kabupaten Polewali Mandar"
  ]},
  {g:"Sulawesi Selatan", i:[
    "Kabupaten Bantaeng","Kabupaten Barru","Kabupaten Bone",
    "Kabupaten Bulukumba","Kabupaten Enrekang","Kabupaten Gowa",
    "Kabupaten Jeneponto","Kabupaten Kepulauan Selayar","Kabupaten Luwu",
    "Kabupaten Luwu Timur","Kabupaten Luwu Utara","Kabupaten Maros",
    "Kabupaten Pangkajene dan Kepulauan","Kabupaten Pinrang",
    "Kabupaten Sidenreng Rappang","Kabupaten Sinjai","Kabupaten Soppeng",
    "Kabupaten Takalar","Kabupaten Tana Toraja","Kabupaten Toraja Utara",
    "Kabupaten Wajo",
    "Kota Makassar","Kota Palopo","Kota Parepare"
  ]},
  {g:"Sulawesi Tenggara", i:[
    "Kabupaten Bombana","Kabupaten Buton","Kabupaten Buton Selatan",
    "Kabupaten Buton Tengah","Kabupaten Buton Utara","Kabupaten Kolaka",
    "Kabupaten Kolaka Timur","Kabupaten Kolaka Utara","Kabupaten Konawe",
    "Kabupaten Konawe Kepulauan","Kabupaten Konawe Selatan","Kabupaten Konawe Utara",
    "Kabupaten Muna","Kabupaten Muna Barat","Kabupaten Wakatobi",
    "Kota Baubau","Kota Kendari"
  ]},

  // ════════════════════════════════
  // MALUKU
  // ════════════════════════════════
  {g:"Maluku", i:[
    "Kabupaten Buru","Kabupaten Buru Selatan","Kabupaten Kepulauan Aru",
    "Kabupaten Kepulauan Tanimbar","Kabupaten Maluku Barat Daya",
    "Kabupaten Maluku Tengah","Kabupaten Maluku Tenggara",
    "Kabupaten Seram Bagian Barat","Kabupaten Seram Bagian Timur",
    "Kota Ambon","Kota Tual"
  ]},
  {g:"Maluku Utara", i:[
    "Kabupaten Halmahera Barat","Kabupaten Halmahera Selatan",
    "Kabupaten Halmahera Tengah","Kabupaten Halmahera Timur",
    "Kabupaten Halmahera Utara","Kabupaten Kepulauan Sula",
    "Kabupaten Pulau Morotai","Kabupaten Pulau Taliabu",
    "Kota Ternate","Kota Tidore Kepulauan"
  ]},

  // ════════════════════════════════
  // PAPUA — 6 provinsi (UU DOB 2022)
  // ════════════════════════════════

  // Papua Barat (UU 14/2022, setelah PBD memisah): 7 kab
  // Catatan: Manokwari = ibu kota kabupaten, bukan kota otonom
  {g:"Papua Barat", i:[
    "Kabupaten Fakfak","Kabupaten Kaimana","Kabupaten Manokwari",
    "Kabupaten Manokwari Selatan","Kabupaten Pegunungan Arfak",
    "Kabupaten Teluk Bintuni","Kabupaten Teluk Wondama"
  ]},

  // Papua Barat Daya (DOB UU 29/2022): 5 kab + 1 kota
  {g:"Papua Barat Daya", i:[
    "Kabupaten Maybrat","Kabupaten Raja Ampat","Kabupaten Sorong",
    "Kabupaten Sorong Selatan","Kabupaten Tambrauw",
    "Kota Sorong"
  ]},

  // Papua (induk, setelah 4 DOB memisah): 8 kab + 1 kota
  {g:"Papua", i:[
    "Kabupaten Biak Numfor","Kabupaten Jayapura","Kabupaten Keerom",
    "Kabupaten Kepulauan Yapen","Kabupaten Mamberamo Raya",
    "Kabupaten Sarmi","Kabupaten Supiori","Kabupaten Waropen",
    "Kota Jayapura"
  ]},

  // Papua Pegunungan (DOB UU 15/2022): 8 kab
  {g:"Papua Pegunungan", i:[
    "Kabupaten Jayawijaya","Kabupaten Lanny Jaya","Kabupaten Mamberamo Tengah",
    "Kabupaten Nduga","Kabupaten Pegunungan Bintang",
    "Kabupaten Tolikara","Kabupaten Yahukimo","Kabupaten Yalimo"
  ]},

  // Papua Selatan (DOB UU 14/2022): 4 kab
  {g:"Papua Selatan", i:[
    "Kabupaten Asmat","Kabupaten Boven Digoel",
    "Kabupaten Mappi","Kabupaten Merauke"
  ]},

  // Papua Tengah (DOB UU 16/2022): 8 kab
  {g:"Papua Tengah", i:[
    "Kabupaten Deiyai","Kabupaten Dogiyai","Kabupaten Intan Jaya",
    "Kabupaten Mimika","Kabupaten Nabire","Kabupaten Paniai",
    "Kabupaten Puncak","Kabupaten Puncak Jaya"
  ]}

];
// Alias pendek agar kompatibel dengan kode lama yang memakai nama "DATA"
var DATA = WILAYAH_DATA;

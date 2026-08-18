# Panduan Upgrade: Sistem Sampling & Titik Ideal

## 🎯 Ringkasan Perubahan

Sistem sampling dan penentuan titik ideal telah diupgrade untuk memenuhi requirements berikut:

### ✅ Requirements yang Dipenuhi

1. **Minimal 50 Titik Sampel per Wilayah**
   - Grid adaptif 8×8 (64 titik)
   - Boundary sampling (20 titik di sepanjang tepi)
   - Random fill untuk mencapai minimal 50 titik

2. **Distribusi Merata & Sampai Ujung Wilayah**
   - Grid teratur untuk coverage dasar
   - Titik boundary untuk memastikan coverage sampai ujung
   - Anti-clustering (jarak minimum antar titik)
   - Random sampling terkontrol untuk fill gaps

3. **Titik Ekstrem = Tertinggi & Terendah**
   - Identifikasi otomatis titik tertinggi (max elevation)
   - Identifikasi otomatis titik terendah (min elevation)
   - Badge merah pada marker dan tabel

4. **Titik Ideal Berdasarkan Multiple Kriteria**
   - ✅ Ketinggian mendekati rata-rata wilayah (bobot 40%)
   - ✅ Berada di pemukiman penduduk (bobot 35%)
   - ✅ Dekat masjid/musala (bonus 25%)
   - ❌ Bukan di: hutan, danau, jalan raya, sungai, laut (diskualifikasi)

---

## 📊 Detail Algoritma Sampling

### 1. Grid Sampling (8×8)
```javascript
var gridSize = 8; // 64 titik potensial
for (var i = 1; i <= gridSize; i++) {
  for (var j = 1; j <= gridSize; j++) {
    var lo = minLng + i * stepLng;
    var la = minLat + j * stepLat;
    if (isPointInPolygons(lo, la, rings)) {
      // Tambahkan ke array
    }
  }
}
```

**Keuntungan:**
- Distribusi teratur dan konsisten
- Coverage area yang baik
- Mudah diprediksi

### 2. Boundary Sampling (20 Titik)
```javascript
var boundaryStep = Math.max(1, Math.floor(boundaryRing.length / 20));
for (var k = 0; k < boundaryRing.length; k += boundaryStep) {
  // Ambil titik boundary dengan offset 2% ke dalam
  var insetLng = bLng + (offsetLng - bLng) * 0.02;
  var insetLat = bLat + (offsetLat - bLat) * 0.02;
}
```

**Keuntungan:**
- Memastikan coverage sampai ujung wilayah
- Mendeteksi variasi elevasi di tepi
- Offset mencegah edge issues

### 3. Random Fill (Sampai 50+ Titik)
```javascript
while (latArray.length < targetMinimum && attempts < maxAttempts) {
  var randLng = minLng + Math.random() * (maxLng - minLng);
  var randLat = minLat + Math.random() * (maxLat - minLat);
  
  // Cek jarak minimum untuk distribusi merata
  if (!tooClose && isPointInPolygons(randLng, randLat, rings)) {
    latArray.push(randLat.toFixed(6));
    lngArray.push(randLng.toFixed(6));
  }
}
```

**Keuntungan:**
- Mengisi gap yang terlewat grid
- Memastikan minimal 50 titik
- Anti-clustering dengan min distance check

---

## 🎯 Detail Algoritma Titik Ideal

### Fase 1: Scoring Kandidat

#### Kriteria 1: Ketinggian Mendekati Rata-rata (40%)
```javascript
var elevDiff = Math.abs(d.elev - avgEle);
var elevScore = Math.max(0, 40 - (elevDiff / avgEle) * 40);
```

**Scoring:**
- Selisih 0m → 40 poin
- Selisih 5m → ~38 poin
- Selisih 10% dari avg → 36 poin
- Selisih 50% dari avg → 20 poin

#### Kriteria 2: Lokasi di Pemukiman (35%)
```javascript
// Dari data Nominatim reverse geocoding
if (type.includes('residential') || landuse.includes('residential')) {
  locationScore = 35; // PRIORITAS TINGGI
}
else if (type.includes('house') || type.includes('building')) {
  locationScore = 25; // PRIORITAS SEDANG
}
// DISKUALIFIKASI TOTAL jika:
else if (addrStr.includes('forest') || addrStr.includes('lake') || 
         addrStr.includes('highway') || addrStr.includes('river') || 
         addrStr.includes('sea')) {
  score = 0; // Tidak layak
}
```

**Tipe Lokasi Diterima:**
- ✅ Residential / Perumahan → 35 poin
- ✅ House / Building → 25 poin
- ✅ Suburb / Neighbourhood → 25 poin
- ⚠️ Area umum → 10 poin

**Tipe Lokasi Ditolak:**
- ❌ Hutan (forest) → 0 poin
- ❌ Danau (lake, water) → 0 poin
- ❌ Jalan raya (highway) → 0 poin
- ❌ Sungai (river) → 0 poin
- ❌ Laut (sea) → 0 poin

### Fase 2: Bonus Masjid/Musala (25%)

Untuk top 5 kandidat, sistem mencari masjid dalam radius 500m menggunakan **Overpass API**:

```javascript
var query = '[out:json][timeout:10];' +
            '(' +
            '  node["amenity"="place_of_worship"]["religion"="muslim"]' +
            '    (around:500,' + lat + ',' + lng + ');' +
            '  way["amenity"="place_of_worship"]["religion"="muslim"]' +
            '    (around:500,' + lat + ',' + lng + ');' +
            ');' +
            'out center 10;';
```

**Bonus Scoring:**
- Ada masjid/musala dalam 500m → +25 poin
- Tidak ada masjid → +0 poin

**Toleransi Elevasi:**
Jika ada masjid di dekat titik dengan selisih ketinggian beberapa meter, sistem akan:
1. Memberi bonus 25 poin ke kandidat tersebut
2. Meskipun elevasi sedikit berbeda, total score bisa lebih tinggi
3. Prioritas: masjid > elevasi presisi

### Fase 3: Pemilihan Final

```javascript
candidates.sort(function(a, b) {
  return b.score - a.score; // Sort descending
});

var winner = candidates[0]; // Skor tertinggi
winner.data.isIdeal = true;
```

---

## 📈 Contoh Scoring

### Contoh 1: Pemukiman Dekat Masjid (Winner)
```
Koordinat: -7.250000, 112.750000
Elevasi: 8m (rata-rata wilayah: 10m)

Kriteria:
  1. Elevasi Score: 40 × (1 - 2/10) = 32 poin
  2. Lokasi: residential = 35 poin
  3. Masjid: 2 masjid dalam 500m = 25 poin
  
TOTAL: 92 poin ★ MENANG
```

### Contoh 2: Elevasi Sempurna tapi Bukan Pemukiman
```
Koordinat: -7.251000, 112.755000
Elevasi: 10m (rata-rata wilayah: 10m)

Kriteria:
  1. Elevasi Score: 40 poin (sempurna!)
  2. Lokasi: area umum = 10 poin
  3. Masjid: tidak ada = 0 poin
  
TOTAL: 50 poin
```

### Contoh 3: Diskualifikasi (Danau)
```
Koordinat: -7.260000, 112.760000
Elevasi: 9m (rata-rata wilayah: 10m)

Kriteria:
  1. Elevasi Score: 36 poin
  2. Lokasi: lake (danau) = DISKUALIFIKASI
  
TOTAL: 0 poin ❌ DITOLAK
```

---

## 🎨 Visual Indicators

### Marker Colors & Sizes

| Tipe | Warna | Ukuran | Border |
|------|-------|--------|--------|
| **Titik Ideal** | 🟠 Orange (#f59e0b) | 9px | Kuning tebal |
| **Titik Ekstrem** | Sesuai elevasi | 8px | Merah tebal |
| **Rendah (<50m)** | 🔵 Cyan (#06b6d4) | 5.5px | Putih tipis |
| **Sedang (50-250m)** | 🟢 Hijau (#10b981) | 5.5px | Putih tipis |
| **Tinggi (250-1000m)** | 🟠 Orange (#f97316) | 5.5px | Putih tipis |
| **Sangat Tinggi** | 🟣 Ungu (#8b5cf6) | 5.5px | Putih tipis |

### Popup Badges

**Titik Ideal:**
```
┌─────────────────────────────────────┐
│ ★ TITIK IDEAL WILAYAH ★             │ ← Gradien orange-gold
├─────────────────────────────────────┤
│ 🎯 elevasi dekat avg • di pemukiman │
│    • 3 masjid dalam 500m            │
└─────────────────────────────────────┘
```

**Titik Ekstrem:**
```
┌─────────────────────────────────────┐
│ ⚠ TITIK EKSTREM WILAYAH            │ ← Background merah
└─────────────────────────────────────┘
```

---

## 📍 Perubahan pada Marker "Rata-rata"

Marker bintang emas (★) kini menunjukkan **Titik Ideal** (bukan rata-rata matematis):

### Sebelumnya:
- Centroid koordinat (lat/lng rata-rata)
- Elevasi rata-rata (mungkin tidak ada titik fisik)
- Tidak memperhatikan lokasi atau masjid

### Sekarang:
- Titik sampel NYATA yang terpilih
- Elevasi mendekati rata-rata
- Di pemukiman, dekat masjid
- Cocok untuk dijadikan referensi praktis

---

## 🔍 Console Logging

Sistem akan menampilkan informasi lengkap di console browser:

```
📊 Total titik sampel yang akan diambil: 67
🔴 Titik Tertinggi: 1247 m di index 23
🔵 Titik Terendah: 4 m di index 45
📊 Elevasi rata-rata wilayah: 125.34 m

🎯 Mencari titik ideal...
   Elevasi rata-rata: 125.34 m
   Koordinat rata-rata: -7.250000 112.750000

📋 Top kandidat sebelum pengecekan masjid:
  1. #34 - Score: 67.5 - Elev: 122 m - Loc: pemukiman
  2. #12 - Score: 62.3 - Elev: 130 m - Loc: pemukiman
  3. #56 - Score: 58.1 - Elev: 118 m - Loc: area perkotaan

🕌 Kandidat #34: Ditemukan 3 masjid
🕌 Kandidat #12: Ditemukan 1 masjid

🏆 TITIK IDEAL TERPILIH:
   Titik Sampel #34
   Koordinat: -7.248567 112.752341
   Elevasi: 122 m
   Skor Total: 92.5
   Lokasi: pemukiman
   Masjid terdekat: 3
   Alasan: elevasi dekat avg (3.3m), ✅ DI PEMUKIMAN, ✅ 3 masjid dalam 500m

✅ Penentuan titik ideal selesai!
```

---

## ⚙️ Konfigurasi

### Menyesuaikan Jumlah Minimal Sampel
```javascript
var targetMinimum = 50; // Default: 50 titik
```

Ubah nilai ini di fungsi `lakukanSamplingElevasi()` jika ingin minimal lebih banyak/sedikit.

### Menyesuaikan Radius Pencarian Masjid
```javascript
var radius = 500; // Default: 500 meter
```

Ubah nilai ini di fungsi `_cariMasjidTerdekat()`.

### Menyesuaikan Bobot Kriteria
Edit di fungsi `cariTitikIdeal()`:
```javascript
var elevScore = Math.max(0, 40 - (elevDiff / avgEle) * 40); // 40%
var locationScore = 35; // Pemukiman: 35%
candidate.score += 25; // Bonus masjid: 25%
```

---

## 🚀 Testing & Verification

### 1. Test Jumlah Sampel
```javascript
// Di console browser setelah memilih wilayah
console.log('Total sampel:', currentSampleData.length);
console.log('Harus >= 50:', currentSampleData.length >= 50);
```

### 2. Test Titik Ekstrem
```javascript
var extremes = currentSampleData.filter(d => d.isExtreme);
console.log('Titik ekstrem:', extremes.length); // Harus = 2
console.log('Tertinggi:', Math.max(...currentSampleData.map(d => d.elev)));
console.log('Terendah:', Math.min(...currentSampleData.map(d => d.elev)));
```

### 3. Test Titik Ideal
```javascript
var ideal = currentSampleData.find(d => d.isIdeal);
if (ideal) {
  console.log('Titik Ideal:', ideal);
  console.log('Elevasi:', ideal.elev, 'm');
  console.log('Lokasi:', ideal.alamat?.ringkas || 'Loading...');
  console.log('Alasan:', ideal.idealReasons);
} else {
  console.warn('Titik ideal tidak ditemukan!');
}
```

### 4. Test Distribusi Merata
```javascript
// Hitung jarak rata-rata antar titik
var distances = [];
for (var i = 0; i < currentSampleData.length - 1; i++) {
  var d1 = currentSampleData[i];
  var d2 = currentSampleData[i + 1];
  var dist = Math.sqrt(
    Math.pow(d1.lat - d2.lat, 2) + 
    Math.pow(d1.lng - d2.lng, 2)
  );
  distances.push(dist);
}
console.log('Jarak avg:', distances.reduce((a,b) => a+b) / distances.length);
console.log('Jarak min:', Math.min(...distances));
console.log('Jarak max:', Math.max(...distances));
```

---

## 🐛 Troubleshooting

### Problem: Kurang dari 50 sampel
**Penyebab:** Wilayah terlalu kecil atau bentuk kompleks

**Solusi:**
1. Sistem sudah menggunakan 3 metode (grid + boundary + random)
2. Jika masih kurang, cek console untuk warning
3. Pertimbangkan turunkan `targetMinimum` untuk wilayah kecil

### Problem: Titik ideal tidak di pemukiman
**Penyebab:** Data Nominatim tidak lengkap atau wilayah tidak punya pemukiman

**Solusi:**
1. Cek console log untuk alasan scoring
2. Sistem akan pilih kandidat terbaik yang tersedia
3. Jika semua titik bukan pemukiman, skor elevasi jadi dominan

### Problem: Tidak ada masjid terdekat
**Penyebab:** Area tidak punya masjid atau data OSM belum lengkap

**Solusi:**
1. Sistem tetap akan pilih titik terbaik tanpa bonus masjid
2. Kriteria elevasi & lokasi sudah cukup (75%)
3. Pertimbangkan update data OSM untuk area tersebut

### Problem: Request Overpass API timeout
**Penyebab:** Server overpass lambat atau overload

**Solusi:**
1. Sistem sudah ada timeout 10 detik
2. Jika timeout, scoring berlanjut tanpa bonus masjid
3. Coba lagi atau gunakan Overpass instance alternatif

---

## 📝 API Endpoints yang Digunakan

### 1. Open-Meteo Elevation API
```
https://api.open-meteo.com/v1/elevation
```
- Gratis, tanpa API key
- Rate limit: generous
- Batch support: hingga 100 koordinat

### 2. Nominatim Reverse Geocoding
```
https://nominatim.openstreetmap.org/reverse
```
- Gratis untuk usage wajar
- Rate limit: 1 request/second
- Debouncing: 700ms per request

### 3. Overpass API (Masjid Search)
```
https://overpass-api.de/api/interpreter
```
- Gratis untuk queries sederhana
- Timeout: 10 detik
- Query: place_of_worship + religion=muslim

---

## 🔮 Future Improvements

### 1. Machine Learning Scoring
Gunakan ML untuk prediksi lokasi ideal berdasarkan:
- Historical data
- Population density
- Land use patterns
- Accessibility scores

### 2. Multi-Objective Optimization
Implementasi Pareto optimization untuk:
- Trade-off antar kriteria
- Multiple ideal points
- User preference weighting

### 3. Offline Data Cache
- Pre-download OSM data untuk Indonesia
- Local Overpass instance
- Faster mosque search

### 4. Advanced Clustering
- K-means untuk distribusi optimal
- Density-based sampling
- Adaptive grid size

---

## 📞 Support

Jika ada pertanyaan atau issues, cek:
1. Console browser untuk error logs
2. Network tab untuk API failures
3. File ini untuk troubleshooting guide

**Happy Sampling! 🎯**

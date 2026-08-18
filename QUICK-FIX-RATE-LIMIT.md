# 🚨 Quick Fix: Rate Limit Issues

## Masalah Saat Ini

Anda sedang mengalami rate limit dari **KEDUA** API:
1. ✅ **Nominatim** (geocoding) - sudah diperbaiki
2. ❌ **Overpass** (masjid search) - **MASIH KENA RATE LIMIT**

```
429 (Too Many Requests)
XML error: "<?xml version..."
```

## ⚡ Solusi INSTANT (Rekomendasi)

**SKIP pencarian masjid sepenuhnya** untuk sementara.

### Cara 1: Via Konfigurasi (RECOMMENDED)

Di `index.html` line ~1848, ubah:

```javascript
var SKIP_MOSQUE_SEARCH = true;  // ← SET KE true
```

**Hasil:**
- ✅ Proses selesai dalam ~45 detik
- ✅ Titik ideal tetap dipilih (berdasarkan elevasi + lokasi 75%)
- ✅ Tidak ada error 429
- ⚪ Tidak ada bonus masjid (25% kriteria)

### Cara 2: Comment Out Function Call

Di `index.html` line ~1863, uncomment 2 baris ini:

```javascript
// _pilihTitikIdealAkhir(topCandidates, sesiId);
// return;
```

Menjadi:

```javascript
_pilihTitikIdealAkhir(topCandidates, sesiId);
return;
```

Dan comment baris ini:

```javascript
// _cariMasjidTerdekat(topCandidates, sesiId);
```

---

## 🕐 Solusi MENUNGGU

Jika ingin tetap pakai pencarian masjid:

### Tunggu 10-15 Menit

Overpass API mem-ban IP Anda sementara karena:
- Terlalu banyak request dalam waktu singkat
- Multiple testing berturut-turut

**Setelah 10-15 menit:**
1. Close semua tab aplikasi
2. Restart browser (clear cache)
3. Ubah `SKIP_MOSQUE_SEARCH = false`
4. Test SATU wilayah saja (jangan banyak)

---

## 🎯 Mengapa Rate Limit Terjadi?

### Timeline yang Kemungkinan Terjadi:

```
1. Test pertama (50 sampel)
   → 50 × geocoding Nominatim (OK)
   → 5 × pencarian masjid Overpass (OK)

2. Test kedua (langsung setelahnya)
   → 50 × geocoding Nominatim (mulai lambat)
   → 5 × pencarian masjid Overpass (429!)

3. Test ketiga (refresh/retry)
   → 30 × geocoding Nominatim (429!)
   → 5 × pencarian masjid Overpass (429!)

4. Sekarang: IP banned sementara (10-15 menit)
```

### API Rate Limits:

| API | Limit | Anda Pakai | Status |
|-----|-------|------------|--------|
| **Nominatim** | 1/sec | 30 req × 1.5s = OK | ✅ Fixed |
| **Overpass** | ~10/min | 5 req × 1.5s = OK | ⚠️ Tapi kena ban karena test berulang |

---

## 🔧 Best Practices untuk Development

### 1. Gunakan Sample Data

Buat mock data untuk testing:

```javascript
// Di awal file, tambahkan:
var USE_MOCK_DATA = true; // Set true untuk dev

function _cariMasjidTerdekat(candidates, sesiId) {
  if (USE_MOCK_DATA) {
    console.log('🧪 Using mock mosque data (dev mode)');
    candidates.forEach(function(c, idx) {
      c.mosqueCount = idx % 3; // 0, 1, 2, 0, 1, 2...
      if (c.mosqueCount > 0) {
        c.score += 25;
        c.reasons.push('✅ ' + c.mosqueCount + ' masjid (MOCK)');
      }
    });
    _pilihTitikIdealAkhir(candidates, sesiId);
    return;
  }
  
  // Real API call...
}
```

### 2. Cache Results Locally

```javascript
// Save to localStorage
var cacheKey = 'mosque_cache_' + lat.toFixed(3) + '_' + lng.toFixed(3);
var cached = localStorage.getItem(cacheKey);

if (cached) {
  return Promise.resolve(JSON.parse(cached));
}

// ... fetch dari API
.then(function(result) {
  localStorage.setItem(cacheKey, JSON.stringify(result));
  return result;
});
```

### 3. Limit Testing to 1 Region

Tambahkan counter:

```javascript
var TEST_MODE = true;
var testCount = 0;

function pilihWilayah(kabkot) {
  if (TEST_MODE) {
    testCount++;
    if (testCount > 1) {
      alert('TEST MODE: Batasi 1 wilayah per session untuk avoid rate limit');
      return;
    }
  }
  // ... normal code
}
```

---

## 📊 Comparison: Dengan vs Tanpa Masjid

### Dengan Pencarian Masjid (100% Kriteria)

**Keuntungan:**
- ✅ Titik ideal lebih akurat
- ✅ Prioritas lokasi dengan masjid

**Kerugian:**
- ⏱️ Waktu lebih lama (~8 detik lebih lama)
- ⚠️ Risiko rate limit tinggi
- ❌ Bisa gagal jika IP di-ban

**Score Example:**
```
Kandidat #34:
  - Elevasi: 32.5/40 poin
  - Lokasi: 35/35 poin
  - Masjid: 25/25 poin
  TOTAL: 92.5/100 ★ WINNER
```

### Tanpa Pencarian Masjid (75% Kriteria)

**Keuntungan:**
- ✅ Cepat (~45 detik vs ~53 detik)
- ✅ Tidak ada risiko rate limit
- ✅ Selalu berhasil

**Kerugian:**
- ⚪ Bonus masjid tidak dihitung
- ⚪ Mungkin pilih titik yang agak jauh dari masjid

**Score Example:**
```
Kandidat #34:
  - Elevasi: 32.5/40 poin
  - Lokasi: 35/35 poin
  - Masjid: (tidak dihitung)
  TOTAL: 67.5/75 ★ WINNER
```

**Catatan:** Sistem tetap pilih titik terbaik, hanya saja tanpa preferensi masjid.

---

## 🎛️ Konfigurasi Rekomendasi

### Untuk Development (Sekarang)

```javascript
var SKIP_MOSQUE_SEARCH = true;   // Skip masjid
var maxGeocode = 20;              // Hanya 20 titik
var USE_MOCK_DATA = true;         // Mock data (optional)
```

### Untuk Testing (Setelah Ban Hilang)

```javascript
var SKIP_MOSQUE_SEARCH = false;  // Aktifkan masjid
var maxGeocode = 30;             // 30 titik
var USE_MOCK_DATA = false;       // Real API
```

### Untuk Production (Deploy)

```javascript
var SKIP_MOSQUE_SEARCH = false;  // Aktifkan masjid
var maxGeocode = 30;             // 30 titik
var USE_MOCK_DATA = false;       // Real API

// + Add caching
// + Add retry logic
// + Add better error handling
```

---

## 🚀 Action Plan

### Immediate (Sekarang):

1. ✅ **Set `SKIP_MOSQUE_SEARCH = true`**
2. ✅ Refresh browser
3. ✅ Test dengan 1 wilayah
4. ✅ Verify sistem berjalan tanpa error

### Short Term (10-15 menit):

1. ⏳ Tunggu rate limit hilang
2. ✅ Set `SKIP_MOSQUE_SEARCH = false`
3. ✅ Test lagi dengan 1 wilayah
4. ✅ Jika OK, proceed normal

### Long Term (Sebelum Production):

1. 📦 Implementasi caching
2. 🧪 Setup mock data untuk dev
3. ⚙️ Add environment config (dev vs prod)
4. 🔄 Consider alternative API atau self-hosted

---

## 📝 Checklist

Sebelum test lagi, pastikan:

- [ ] `SKIP_MOSQUE_SEARCH = true` (untuk saat ini)
- [ ] Browser di-refresh (Ctrl+Shift+R)
- [ ] Console di-clear (untuk log bersih)
- [ ] Hanya test 1 wilayah
- [ ] Tunggu selesai sebelum test lagi
- [ ] Check console untuk error

---

## 💡 Tips Tambahan

### Alternatif Pencarian Masjid

Jika Overpass tetap bermasalah:

**Opsi 1: Nominatim Search**
```javascript
// Lebih lambat tapi lebih stabil
var url = 'https://nominatim.openstreetmap.org/search?q=masjid&...';
```

**Opsi 2: Manual Database**
```javascript
// Pre-load data masjid Indonesia
var mosqueDB = {
  '-7.250,112.750': 3, // Ada 3 masjid
  '-7.260,112.760': 1, // Ada 1 masjid
  // ...
};
```

**Opsi 3: Skip di Production**
```javascript
// Production tidak pakai pencarian masjid
// User bisa tambah info manual nanti
```

---

## 🎓 Lesson Learned

### What Went Wrong:

1. ❌ Too many API calls in development
2. ❌ No caching mechanism
3. ❌ No rate limit handling
4. ❌ Testing berulang-ulang tanpa delay

### What We Fixed:

1. ✅ Added smart sampling (30 max)
2. ✅ Added sequential processing
3. ✅ Added rate limit detection
4. ✅ Added skip option

### What's Next:

1. 🔜 Add caching layer
2. 🔜 Add mock data for dev
3. 🔜 Better error recovery
4. 🔜 Consider alternatives

---

## 📞 Quick Reference

**Aktifkan skip masjid:**
```javascript
var SKIP_MOSQUE_SEARCH = true; // Line ~1848
```

**Nonaktifkan skip masjid:**
```javascript
var SKIP_MOSQUE_SEARCH = false; // Line ~1848
```

**Kurangi geocoding:**
```javascript
var maxGeocode = 20; // Line ~1683 (default: 30)
```

**Check status di console:**
```javascript
// Lihat log:
⏭️ PENCARIAN MASJID DI-SKIP (konfigurasi)
   Pemilihan berdasarkan elevasi + lokasi saja (75% kriteria)
```

---

**TL;DR:** Set `SKIP_MOSQUE_SEARCH = true` di line 1848, refresh, done! ✨

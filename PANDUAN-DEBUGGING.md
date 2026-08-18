# 🔍 PANDUAN DEBUGGING DROPDOWN WILAYAH

**Tanggal**: 18 Agustus 2026  
**Status**: Ready untuk debugging

---

## 📋 LANGKAH-LANGKAH DEBUGGING

### ✅ STEP 1: Buka File Debug (SUDAH DIBUKA ✓)

File **`DEBUG-WILAYAH-SIMPLE.html`** sudah dibuka di browser Anda.

**Apa yang akan Anda lihat:**
- ✓ Status pemuatan file `wilayah.js`
- ✓ Analisis data WILAYAH_DATA (jumlah provinsi & kab/kota)
- ✓ Status elemen DOM
- ✓ Sample data 3 provinsi pertama
- ✓ Tombol-tombol untuk testing

---

### ✅ STEP 2: Periksa Hasil Diagnostic

Di halaman debug, perhatikan bagian **"1. Status Pemuatan File"**:

#### ✅ Jika muncul: **"✓ wilayah.js berhasil dimuat"**
→ **BAGUS!** File berhasil dimuat. Lanjut ke Step 3.

#### ❌ Jika muncul: **"✗ wilayah.js TIDAK DIMUAT"**
→ **MASALAH!** Ada 3 kemungkinan:

**A. File tidak ada atau path salah**
```powershell
# Cek apakah file ada
Test-Path "d:\Unduhan\Kiro\Topografi TT\wilayah.js"
# Harus return: True
```

**B. File ada tapi ada error JavaScript di dalamnya**
- Tekan **F12** di browser
- Lihat tab **Console**
- Cari pesan error merah

**C. CORS policy blocking (jika buka via file://)**
- Solusi: Gunakan local server
```powershell
# Masuk ke folder
cd "d:\Unduhan\Kiro\Topografi TT"

# Start HTTP server (pilih salah satu):
# Python (jika ada):
python -m http.server 8000

# Node.js (jika ada):
npx http-server -p 8000

# PHP (jika ada):
php -S localhost:8000
```
Kemudian buka: `http://localhost:8000/DEBUG-WILAYAH-SIMPLE.html`

---

### ✅ STEP 3: Periksa Data Statistics

Lihat bagian **"2. Analisis Data WILAYAH_DATA"**.

#### ✅ Yang HARUS muncul:
```
📍 Total Provinsi: 38
🏙️ Total Kab/Kota: 514
📈 Rata-rata per Provinsi: ~14
```

#### ✅ Jika angka-angka ini BENAR:
→ Data valid! Masalah ada di aplikasi utama, bukan di data.

#### ❌ Jika angka berbeda atau 0:
→ File `wilayah.js` corrupt atau tidak lengkap.
Solusi: Download ulang atau restore dari backup.

---

### ✅ STEP 4: Test Dropdown Manual

Klik tombol **"🧪 Test Dropdown Manual"** di halaman debug.

#### ✅ Yang HARUS terjadi:
- Popup window baru terbuka
- Dropdown SELECT muncul
- Klik dropdown → muncul list provinsi dan kab/kota
- Pilih salah satu → muncul alert dengan nama yang dipilih

#### ✅ Jika berhasil:
→ **KONFIRMASI:** Data dan dropdown berfungsi!
→ **Kesimpulan:** Masalah ada di `index.html`, bukan di `wilayah.js`

#### ❌ Jika gagal:
→ Ada masalah dengan browser atau data

---

### ✅ STEP 5: Buka Aplikasi Utama

Klik tombol **"🌏 Buka Aplikasi Utama"** atau buka manual:

```powershell
# Buka di browser
Invoke-Item "d:\Unduhan\Kiro\Topografi TT\index.html"
```

#### Setelah aplikasi terbuka:

1. **Tekan F12** (buka DevTools)
2. **Klik tab Console**
3. **Perhatikan pesan-pesan log**

---

### ✅ STEP 6: Analisis Console Log

Cari pesan-pesan ini di console:

#### ✅ PESAN YANG HARUS ADA:
```javascript
========================================
Peta Elevasi Indonesia - Starting...
Version: 3.3.2
========================================
Starting map initialization...
Checking Leaflet availability: Available
Checking map container: Found
✓ Map object created successfully
✓ Zoom control added
✓ Basemaps defined
✓ OSM layer added to map
✓ Map size optimized (immediate)
✓✓✓ MAP IS READY AND LOADED ✓✓✓
Initializing global variables...
Global variables initialized successfully
Dropdown wilayah berhasil diinisialisasi  ← PENTING!
```

#### 🔍 PESAN KUNCI:
Cari pesan: **"Dropdown wilayah berhasil diinisialisasi"**

##### ✅ Jika muncul:
→ Dropdown ter-inisialisasi!
→ Coba klik dropdown di sidebar → seharusnya muncul

##### ❌ Jika TIDAK muncul:
→ **INI MASALAHNYA!** Inisialisasi dropdown gagal.
→ Cari pesan error berikut:

```javascript
// Error yang mungkin muncul:
"Element #wilayah-wrap tidak ditemukan. DOM mungkin belum ready."
"Dropdown wilayah: Elemen DOM tidak lengkap"
"WILAYAH_DATA tidak ditemukan atau kosong."
"Error saat inisialisasi dropdown wilayah: ..."
```

---

## 🎯 DIAGNOSIS BERDASARKAN HASIL

### Scenario A: ✅ Data OK, Dropdown Tidak Muncul

**Gejala:**
- ✓ File wilayah.js dimuat
- ✓ Data valid (38 provinsi, 514 kab/kota)
- ✓ Test dropdown manual berhasil
- ❌ Dropdown di aplikasi utama tidak muncul

**Diagnosis:** Masalah timing/initialization di `index.html`

**Solusi:** Lanjut ke FIX (akan saya implementasikan setelah debugging)

---

### Scenario B: ❌ File Tidak Dimuat

**Gejala:**
- ❌ wilayah.js tidak dimuat
- ❌ WILAYAH_DATA undefined

**Diagnosis:** File loading error

**Solusi Cepat:**
1. Pastikan file `wilayah.js` ada
2. Cek permission file (read access)
3. Gunakan local server (bukan file://)
4. Cek console untuk CORS error

---

### Scenario C: ⚠️ Data Incomplete

**Gejala:**
- ✓ File dimuat
- ⚠️ Data tidak lengkap (jumlah provinsi/kab kurang dari expected)

**Diagnosis:** File corrupt

**Solusi:** Restore/download ulang `wilayah.js`

---

## 🔧 PERINTAH DEBUG MANUAL

Jika Anda ingin debug manual, jalankan perintah ini di **Console Browser** (F12):

### 1. Check WILAYAH_DATA
```javascript
// Apakah WILAYAH_DATA loaded?
console.log('WILAYAH_DATA:', typeof WILAYAH_DATA !== 'undefined' ? 'LOADED' : 'NOT LOADED');

// Berapa banyak data?
if (typeof WILAYAH_DATA !== 'undefined') {
  let total = 0;
  WILAYAH_DATA.forEach(p => total += p.i.length);
  console.log('Total:', WILAYAH_DATA.length, 'provinces,', total, 'kab/kota');
}
```

### 2. Check DOM Elements
```javascript
// Apakah elemen dropdown ada?
console.log('wilayah-wrap:', document.getElementById('wilayah-wrap') ? 'OK' : 'NOT FOUND');
console.log('wilayah-panel:', document.getElementById('wilayah-panel') ? 'OK' : 'NOT FOUND');
console.log('wilayah-list:', document.getElementById('wilayah-list') ? 'OK' : 'NOT FOUND');
```

### 3. Check Panel Content
```javascript
// Apakah list ter-populate?
const list = document.getElementById('wilayah-list');
if (list) {
  console.log('List found. Children:', list.children.length);
  console.log('First 3 children:');
  for (let i = 0; i < Math.min(3, list.children.length); i++) {
    console.log(`  [${i}]`, list.children[i].textContent);
  }
} else {
  console.error('wilayah-list NOT FOUND');
}
```

### 4. Manual Show Panel
```javascript
// Force show panel jika hidden
const panel = document.getElementById('wilayah-panel');
if (panel) {
  panel.style.display = 'flex';
  panel.style.flexDirection = 'column';
  panel.style.position = 'fixed';
  panel.style.top = '50%';
  panel.style.left = '50%';
  panel.style.transform = 'translate(-50%, -50%)';
  panel.style.background = 'white';
  panel.style.padding = '20px';
  panel.style.zIndex = '99999';
  panel.style.border = '2px solid #000';
  console.log('Panel forced to show');
} else {
  console.error('Panel not found - cannot show');
}
```

---

## 📊 CHECKLIST DEBUGGING

Gunakan checklist ini untuk tracking progress:

- [ ] 1. File `DEBUG-WILAYAH-SIMPLE.html` dibuka
- [ ] 2. Status file loading checked (pass/fail?)
- [ ] 3. Data statistics checked (38 provinsi, 514 kab/kota?)
- [ ] 4. Test dropdown manual (berhasil/gagal?)
- [ ] 5. Aplikasi utama dibuka (`index.html`)
- [ ] 6. Console browser dibuka (F12)
- [ ] 7. Console log dicek (ada "Dropdown wilayah berhasil diinisialisasi"?)
- [ ] 8. Dropdown di sidebar di-klik (muncul/tidak?)
- [ ] 9. Diagnostic info di-copy (klik "Copy Diagnostic Info")

---

## 📞 HASIL YANG DIHARAPKAN

Setelah debugging, Anda akan tahu:

1. ✅ **Apakah file `wilayah.js` dimuat dengan benar?**
2. ✅ **Apakah data WILAYAH_DATA valid?**
3. ✅ **Apakah elemen DOM lengkap?**
4. ✅ **Di mana tepatnya masalahnya?**

---

## 🎯 NEXT STEP SETELAH DEBUGGING

### Jika semua check PASS tapi dropdown tetap tidak muncul:
→ **Saatnya implementasi FIX!**
→ Beri tahu saya hasil debugging Anda
→ Saya akan implementasikan perbaikan di `index.html`

### Jika ada check yang FAIL:
→ **Beri tahu saya hasil detailnya**
→ Saya akan bantu troubleshoot masalah spesifik

---

## 📋 TEMPLATE LAPORAN

Copy template ini dan isi dengan hasil debugging Anda:

```
=== HASIL DEBUGGING DROPDOWN WILAYAH ===
Tanggal: [TANGGAL]

1. File wilayah.js: [LOADED / NOT LOADED]
2. Data WILAYAH_DATA: [VALID / INVALID / INCOMPLETE]
   - Jumlah Provinsi: [ANGKA]
   - Jumlah Kab/Kota: [ANGKA]

3. Test Dropdown Manual: [BERHASIL / GAGAL]

4. Console Log Aplikasi Utama:
   - Pesan "Dropdown wilayah berhasil diinisialisasi": [ADA / TIDAK ADA]
   - Error messages (jika ada): [COPY PESAN ERROR]

5. Dropdown di Sidebar:
   - Klik dropdown: [MUNCUL / TIDAK MUNCUL]
   - List terisi: [YA / TIDAK]

6. Kesimpulan:
   [TULIS KESIMPULAN ANDA]

==========================================
```

---

**Status Saat Ini**: 🟢 Siap untuk debugging  
**File Debug**: `DEBUG-WILAYAH-SIMPLE.html` (sudah dibuka)  
**File Aplikasi**: `index.html` (belum dibuka - tunggu hasil debug)

Silakan lakukan debugging dan laporkan hasilnya! 🔍

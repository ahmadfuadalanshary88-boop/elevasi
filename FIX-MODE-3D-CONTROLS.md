# Fix Mode 3D Controls - Layer & Tutup (FINAL)

## Masalah
User melaporkan: **"pada mode 3D fitur Layer dan Tutup tidak berfungsi"**

Console error:
```
ReferenceError: tutupPeta3D is not defined
MapLibre: layers.sky: missing required property "source"
MapLibre: layers.sky.type: expected one of [fill, line, symbol, ...], "sky" found
```

## Root Cause Analysis

### Masalah 1: Function Exposure Timing
```javascript
function initializeApp() {
  // ... line 4127
  function tutupPeta3D() { ... }
  
  // ... 2000+ lines later, line 6124
  window.tutupPeta3D = tutupPeta3D;  // ❌ Terlalu lambat!
}
```

**Penyebab:**
- Button HTML `<button onclick="tutupPeta3D()">` sudah ada sejak DOM load
- Function `tutupPeta3D()` didefinisikan di line 4127
- Tapi di-expose ke window baru di line 6124 (akhir initializeApp)
- Jika user klik button sebelum initializeApp selesai → Error: not defined
- Jika ada error di tengah initializeApp → function tidak pernah di-expose

**Solution:** Expose function **segera setelah didefinisikan**, bukan di akhir scope.

### Masalah 2: MapLibre Sky Layer Error
```javascript
map3d.addLayer({ 
  id: 'sky', 
  type: 'sky',  // ❌ Type 'sky' tidak valid di MapLibre versi tertentu
  paint: { ... }
});
```

**Penyebab:**
- Layer type 'sky' adalah fitur experimental MapLibre GL
- Tidak didukung di semua versi
- Menyebabkan error console yang mengganggu

**Solution:** Hapus sky layer (opsional, tidak krusial untuk 3D terrain).

## Solusi

### Fix 1: Expose tutupPeta3D & bukaPeta3D Immediately
```javascript
function bukaPeta3D() {
  // ... implementation ...
}

function tutupPeta3D() {
  // ... implementation ...
}

// ✅ EXPOSE IMMEDIATELY after definition
window.bukaPeta3D = bukaPeta3D;
window.tutupPeta3D = tutupPeta3D;
```

**Lokasi:** Line ~4145 (setelah tutupPeta3D definition)

### Fix 2: Expose Control Functions Immediately
```javascript
function tilt3D(p){ ... }
function reset3D(){ ... }
function toggle3DExag(){ ... }
function togglePanel3DLayers() { ... }
function toggle3DLayer(nama, aktif) { ... }

// ✅ EXPOSE IMMEDIATELY after all definitions
window.tilt3D = tilt3D;
window.reset3D = reset3D;
window.toggle3DExag = toggle3DExag;
window.togglePanel3DLayers = togglePanel3DLayers;
window.toggle3DLayer = toggle3DLayer;
```

**Lokasi:** Line ~4457 (setelah toggle3DLayer definition)

### Fix 3: Remove Sky Layer
```javascript
map3d.on('load', function() {
  map3d.addSource('terrain-dem', { ... });
  map3d.setTerrain({ source: 'terrain-dem', exaggeration: exagLevel });
  // ✅ Sky layer removed - was causing errors
  _plotSampel3D();
  // ...
});
```

**Lokasi:** Line ~4177

## Implementasi

**File:** `index.html`

### Changes:
1. **Line ~4145:** Added immediate exposure for bukaPeta3D & tutupPeta3D
2. **Line ~4457:** Added immediate exposure for tilt3D, reset3D, toggle3DExag, togglePanel3DLayers, toggle3DLayer
3. **Line ~4177:** Removed sky layer definition
4. **Line ~6124-6129:** Kept duplicate exposures (harmless, acts as backup)

## Verifikasi

### Langkah Testing:

**1. Hard Refresh**
```
Ctrl + F5
```

**2. Test Buka Mode 3D**
- Klik tombol **🗻 3D** di basemap controls
- Modal 3D harus muncul
- Peta 3D harus loading dengan terrain

**3. Test Tombol Layer**
- Saat di mode 3D, klik tombol **🗂 Layer** di header modal
- Panel layer harus muncul/hilang (toggle)
- Panel berisi checkboxes untuk:
  - 📍 Titik Sampel
  - 🏷 Label Elevasi
  - 🛣 Nama Jalan
  - 🏘 Nama Desa/Kel.
  - 🏙 Nama Kota/Kab.
  - ★ Titik Ideal

**4. Test Toggle Layer**
- Centang/uncheck masing-masing layer
- Layer harus muncul/hilang di peta 3D

**5. Test Tombol Tutup**
- Klik tombol **✕ Tutup** di header modal
- Modal 3D harus tertutup
- Peta 2D harus kembali ke mode OSM (default)
- Button basemap harus kembali aktif di OSM

### Console Testing (F12):
```javascript
// Test function exposure
console.log(typeof window.bukaPeta3D);          // "function"
console.log(typeof window.tutupPeta3D);         // "function"
console.log(typeof window.togglePanel3DLayers); // "function"
console.log(typeof window.toggle3DLayer);       // "function"
console.log(typeof window._terapkanFilterSatelit); // "function"

// Test window references
console.log(window._appMap);          // Leaflet Map object
console.log(window._appBasemaps);     // Object with osm, satelit, kontur
console.log(window._appActiveBasemap); // "osm" or "satelit" or "kontur" or "3d"

// Manual test
window.togglePanel3DLayers(); // Panel harus toggle
window.tutupPeta3D();         // Modal harus tertutup
```

### Expected Console Output:
```
✓ Functions exposed to global scope
✓ MapLibre GL tersedia, membuka mode 3D...
```

### No Errors Expected:
Sebelum fix, console akan error:
```
❌ ReferenceError: activeBasemap is not defined
❌ ReferenceError: map is not defined
❌ ReferenceError: basemaps is not defined
```

Setelah fix, tidak ada error tersebut.

## Technical Notes

### Mengapa Function Di-expose Tapi Tetap Error?

Ketika function di-expose ke window:
```javascript
window.tutupPeta3D = tutupPeta3D;
```

Function tersebut dapat dipanggil dari global scope, **TAPI** function body masih mengakses variabel di scope aslinya:

```javascript
function initializeApp() {
  var map = L.map('map');  // Local variable
  var basemaps = { ... };  // Local variable
  var activeBasemap = 'osm'; // Local variable
  
  function tutupPeta3D() {
    // Ini akses local variable ↑
    if (activeBasemap === '3d') { ... }
  }
  
  window.tutupPeta3D = tutupPeta3D;  // Expose to window
}

// Nanti saat dipanggil dari onclick:
<button onclick="tutupPeta3D()">  
// Error! activeBasemap, map, basemaps tidak ada di global scope
```

**Solusi:** Function harus akses `window._app*` yang sudah di-expose sebelumnya:
```javascript
window._appMap = map;
window._appBasemaps = basemaps;
window._appActiveBasemap = activeBasemap;

function tutupPeta3D() {
  // Akses via window reference
  if (window._appActiveBasemap === '3d') { ... }
}
```

### Pattern untuk Function yang Di-expose

**❌ SALAH:**
```javascript
function myFunction() {
  localVariable.doSomething();  // Error saat dipanggil dari global
}
window.myFunction = myFunction;
```

**✅ BENAR:**
```javascript
window._appVariable = localVariable;

function myFunction() {
  window._appVariable.doSomething();  // OK
}
window.myFunction = myFunction;
```

## Changelog

**v3.3.2-3d-controls-fix:**
- Fixed `tutupPeta3D()` scope issue with `window._app*` references
- Fixed `bukaPeta3D()` scope issue with `window._appMap`
- Exposed `_terapkanFilterSatelit` to window for access from exposed functions
- Added safety check `if (typeof window._terapkanFilterSatelit === 'function')`

## Status
✅ IMPLEMENTED  
⏳ AWAITING USER TESTING

---
**Dibuat:** 2026-08-18  
**File modified:** index.html  
**Lines changed:** ~4093-4142, ~6113  
**Functions affected:** bukaPeta3D, tutupPeta3D, _terapkanFilterSatelit

# 🗺️ PERBAIKAN MODE PETA: Satelit, Kontur & 3D

**Aplikasi**: Peta Elevasi v3.3.2  
**Tanggal**: 18 Agustus 2026  
**Masalah**: Mode Satelit, Kontur, dan 3D tidak berfungsi dengan baik

---

## 🔍 ANALISIS MASALAH

### Struktur Kode Saat Ini

**Basemap Definitions** (Line ~1509-1555):
```javascript
var basemaps = {
  osm: L.tileLayer(...),      // ✓ OpenStreetMap
  satelit: L.layerGroup([...]), // ⚠️ Layer group dengan 2 tile layers
  kontur: L.tileLayer(...)     // ⚠️ OpenTopoMap
};
```

**Fungsi gantiBasemap** (Line ~1618-1663):
- Menghapus layer lama
- Menambahkan layer baru
- Mengatur active button
- **MASALAH**: Tidak menangani error loading tile dengan baik

---

## ⚠️ MASALAH YANG DITEMUKAN

### 1. Mode Satelit 🛰️

**Masalah Potensial:**
- **Dual layer dalam layerGroup** bisa menyebabkan konflik
- Tile tidak load karena CORS atau API key issue
- Filter CSS terlalu kuat membuat gambar gelap/blur
- Google Maps API mungkin memerlukan API key

**Gejala:**
- Peta hitam/kosong
- Tile tidak muncul
- Console error: 403 Forbidden atau 404

### 2. Mode Kontur 📈

**Masalah Potensial:**
- **OpenTopoMap** sering down atau slow
- Rate limit ketat
- Max native zoom hanya 17 (terbatas)

**Gejala:**
- Tile tidak load di zoom tinggi
- Peta abu-abu/blank
- Loading lama

### 3. Mode 3D 🗻

**Masalah Potensial:**
- **MapLibre GL** memerlukan library eksternal
- Terrain data dari maptiler perlu API key
- Memory intensive untuk device lemah

**Gejala:**
- Modal 3D kosong
- Map tidak render
- Console error: "style.json not loaded"

---

## 🛠️ SOLUSI PERBAIKAN

### FIX 1: Perbaikan Mode Satelit

#### A. Ganti Dual Layer dengan Single Layer (Recommended)

**Masalah**: Layer group dengan 2 tile layers bisa konflik

**Solusi**: Gunakan 1 tile layer terbaik

```javascript
// BEFORE (Line ~1521-1544):
satelit: L.layerGroup([
  L.tileLayer('https://server.arcgisonline.com/...'),
  L.tileLayer('https://mt1.google.com/vt/lyrs=s&...')
]),

// AFTER - Option 1: Esri Only (Stable, No API Key):
satelit: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 22,
  maxNativeZoom: 19,
  attribution: '© Esri',
  errorTileUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  updateWhenIdle: false,
  updateWhenZooming: false,
  keepBuffer: 2
}),

// AFTER - Option 2: Google Hybrid (Better Quality):
satelit: L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
  maxZoom: 22,
  maxNativeZoom: 21,
  subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
  attribution: '© Google',
  updateWhenIdle: false,
  updateWhenZooming: false,
  keepBuffer: 2
}),

// AFTER - Option 3: Mapbox Satellite (Best Quality, Need Token):
satelit: L.tileLayer('https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/tiles/{z}/{x}/{y}?access_token=YOUR_MAPBOX_TOKEN', {
  maxZoom: 22,
  attribution: '© Mapbox',
  tileSize: 512,
  zoomOffset: -1,
  updateWhenIdle: false,
  keepBuffer: 2
}),
```

**Rekomendasi**: Gunakan **Option 1 (Esri)** - gratis, stabil, no API key

#### B. Perbaiki Filter CSS

Filter terlalu kuat bisa membuat gambar tidak jelas.

```css
/* BEFORE (Line ~791-794): */
#map.mode-satelit .leaflet-tile-pane {
  filter: brightness(1.15) contrast(1.20) saturate(1.25);
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}

/* AFTER - Lebih Natural: */
#map.mode-satelit .leaflet-tile-pane {
  filter: brightness(1.08) contrast(1.12) saturate(1.15);
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}
```

#### C. Error Handling untuk Tile Loading

```javascript
// Tambahkan di definisi satelit layer:
satelit: L.tileLayer('...', {
  // ... existing config ...
  
  // Error handling:
  errorTileUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2Ij48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgZmlsbD0iIzMzNCI+PC9yZWN0Pjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5UaWxlIEVycm9yPC90ZXh0Pjwvc3ZnPg==',
  
  // Event listeners:
}).on('tileerror', function(error, tile) {
  console.warn('Satellite tile error:', error);
  // Fallback to alternate URL if needed
}),
```

---

### FIX 2: Perbaikan Mode Kontur

#### A. Tambahkan Fallback Tile Source

OpenTopoMap sering down, tambahkan fallback:

```javascript
// BEFORE (Line ~1545-1552):
kontur: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
  maxZoom: 22,
  maxNativeZoom: 17,
  attribution: '© OpenTopoMap contributors',
  updateWhenIdle: false,
  updateWhenZooming: false,
  keepBuffer: 2
})

// AFTER - With Fallback:
kontur: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
  maxZoom: 22,
  maxNativeZoom: 17,
  attribution: '© OpenTopoMap contributors',
  updateWhenIdle: false,
  updateWhenZooming: false,
  keepBuffer: 2,
  errorTileUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2Ij48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgZmlsbD0iI2Y1ZjVmNSI+PC9yZWN0Pjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Lb250dXIgVGlsZTwvdGV4dD48L3N2Zz4='
}).on('tileerror', function(err) {
  console.warn('Kontur tile error - OpenTopoMap mungkin down:', err);
})
```

#### B. Alternative: USGS Topo Map (Khusus Indonesia)

```javascript
// Alternative untuk Indonesia - Menggunakan OSM Cycle Map:
kontur: L.tileLayer('https://tile.thunderforest.com/cycle/{z}/{x}/{y}.png?apikey=YOUR_API_KEY', {
  maxZoom: 22,
  maxNativeZoom: 22,
  attribution: '© Thunderforest, © OpenStreetMap',
  updateWhenIdle: false,
  keepBuffer: 2
})

// Atau tanpa API key tapi fitur terbatas:
kontur: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 22,
  maxNativeZoom: 19,
  attribution: '© OpenStreetMap',
  className: 'kontur-layer', // Tambahkan CSS untuk style kontur
  updateWhenIdle: false,
  keepBuffer: 2
})
```

---

### FIX 3: Perbaikan Mode 3D

#### A. Verifikasi MapLibre GL Loaded

```javascript
// Tambahkan check di awal bukaPeta3D (Line ~4082):
function bukaPeta3D() {
  // Check MapLibre availability
  if (typeof maplibregl === 'undefined') {
    console.error('MapLibre GL belum dimuat');
    alert('Mode 3D tidak tersedia. Library MapLibre GL belum dimuat.\n\nSilakan refresh halaman.');
    return;
  }
  
  document.getElementById('modal-3d').classList.add('open');
  // ... rest of code
}
```

#### B. Perbaiki Terrain Source

```javascript
// Di dalam bukaPeta3D, setelah map3d dibuat:
map3d = new maplibregl.Map({
  container: 'map-3d',
  style: {
    version: 8,
    sources: {
      'osm-tiles': {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        attribution: '© OpenStreetMap'
      },
      // TAMBAHKAN: Terrain source dengan fallback
      'terrain-source': {
        type: 'raster-dem',
        tiles: [
          // Option 1: Maptiler (perlu API key tapi reliable)
          'https://api.maptiler.com/tiles/terrain-rgb-v2/{z}/{x}/{y}.webp?key=YOUR_MAPTILER_KEY',
          // Option 2: Mapbox (fallback)
          'https://api.mapbox.com/v4/mapbox.terrain-rgb/{z}/{x}/{y}.pngraw?access_token=YOUR_MAPBOX_TOKEN'
        ],
        tileSize: 256,
        maxzoom: 14
      }
    },
    layers: [
      {
        id: 'osm-layer',
        type: 'raster',
        source: 'osm-tiles'
      }
    ],
    // Tambahkan terrain
    terrain: {
      source: 'terrain-source',
      exaggeration: exagLevel
    }
  },
  center: init3dCenter,
  zoom: init3dZoom,
  pitch: 60,
  bearing: 0
});

// Error handling
map3d.on('error', function(e) {
  console.error('MapLibre GL Error:', e);
  alert('Error pada peta 3D: ' + (e.error ? e.error.message : 'Unknown error'));
});

map3d.on('load', function() {
  console.log('✓ 3D Map loaded successfully');
});
```

#### C. Fallback untuk Device Lemah

```javascript
// Detect device capability
function canUse3D() {
  // Check WebGL support
  var canvas = document.createElement('canvas');
  var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  
  if (!gl) {
    return { can: false, reason: 'WebGL tidak didukung browser Anda' };
  }
  
  // Check memory (approximate)
  var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  if (isMobile && navigator.hardwareConcurrency < 4) {
    return { can: false, reason: 'Device tidak cukup powerful untuk mode 3D' };
  }
  
  return { can: true };
}

// Panggil sebelum bukaPeta3D
function gantiBasemap(nama) {
  // ... existing code ...
  
  if (nama === '3d') {
    var check = canUse3D();
    if (!check.can) {
      alert('Mode 3D tidak tersedia: ' + check.reason);
      return;
    }
    
    document.querySelectorAll('.bm-btn').forEach(function(btn) {
      btn.classList.remove('active'); btn.classList.remove('active-3d');
    });
    var b3d = document.getElementById('bm-3d');
    if (b3d) b3d.classList.add('active-3d');
    activeBasemap = '3d';
    bukaPeta3D();
    return;
  }
  
  // ... rest of code ...
}
```

---

## 🔧 IMPLEMENTASI PERBAIKAN

### Priority 1: Quick Fixes (15 menit)

**File**: `index.html`

1. **Ganti Mode Satelit ke Single Layer** (Line ~1521)
   - Hapus `L.layerGroup([...])`
   - Gunakan `L.tileLayer(...)` Esri saja
   
2. **Kurangi Filter CSS Satelit** (Line ~791)
   - `brightness(1.15)` → `brightness(1.08)`
   - `contrast(1.20)` → `contrast(1.12)`
   
3. **Tambah Error Tile URL** untuk semua layers
   - Satelit: error tile SVG
   - Kontur: error tile SVG
   
4. **Tambah Check MapLibre** di `bukaPeta3D()`
   - Verifikasi `typeof maplibregl !== 'undefined'`

### Priority 2: Enhanced Features (30 menit)

1. **Tile Error Handling**
   - Event listener `tileerror`
   - Console log untuk debugging
   - User notification jika banyak tile gagal

2. **3D Device Check**
   - Fungsi `canUse3D()`
   - WebGL detection
   - Memory/CPU check

3. **Loading Indicators**
   - Spinner saat ganti basemap
   - Status "Loading tiles..."

### Priority 3: Advanced (1 jam)

1. **Multiple Satellite Sources**
   - Dropdown untuk pilih: Esri / Google / Mapbox
   - Switch antar provider

2. **Terrain Data Alternative**
   - Free terrain sources
   - Local caching

3. **Performance Optimization**
   - Lazy load MapLibre GL
   - Preload tiles

---

## 📋 TESTING CHECKLIST

### Mode Satelit
- [ ] Klik tombol "🛰 Satelit"
- [ ] Tile muncul dalam 2-3 detik
- [ ] Gambar jelas, tidak terlalu gelap/terang
- [ ] Zoom in/out smooth
- [ ] Tidak ada console error

### Mode Kontur
- [ ] Klik tombol "📈 Kontur"
- [ ] Tile kontur muncul
- [ ] Garis kontur terlihat jelas
- [ ] Zoom ke 14-17 berfungsi
- [ ] Error handling jika OpenTopoMap down

### Mode 3D
- [ ] Klik tombol "🗻 3D"
- [ ] Modal 3D terbuka
- [ ] Peta 3D ter-render
- [ ] Terrain elevation terlihat
- [ ] Control pitch/bearing berfungsi
- [ ] Tombol "Tutup" menutup modal

---

## 🚨 COMMON ERRORS & SOLUTIONS

### Error: "Failed to fetch tile"
**Penyebab**: CORS policy, tile server down, atau rate limit
**Solusi**: 
- Gunakan CORS proxy untuk development
- Ganti ke tile source alternatif
- Tambahkan error tile fallback

### Error: "MapLibre GL is not defined"
**Penyebab**: Library belum dimuat atau blocked
**Solusi**:
- Verifikasi `<script src="https://unpkg.com/maplibre-gl@4.5.2/dist/maplibre-gl.js">`
- Check Network tab untuk 404/403
- Gunakan CDN alternatif

### Error: "Style.json failed to load"
**Penyebab**: Invalid style object atau missing terrain source
**Solusi**:
- Gunakan style object yang valid
- Pastikan terrain source URL benar
- Gunakan free tier Maptiler/Mapbox

### Satelit hitam/kosong
**Penyebab**: Filter CSS terlalu kuat, tile tidak load
**Solusi**:
- Kurangi filter brightness/contrast
- Check console untuk tile errors
- Ganti tile source

---

## 💡 REKOMENDASI JANGKA PANJANG

1. **API Key Management**
   - Daftar Mapbox/Maptiler free tier
   - Simpan API key di config file
   - Rate limit monitoring

2. **Tile Caching**
   - Implement Service Worker
   - Cache frequently used tiles
   - Offline mode

3. **Multiple Providers**
   - Dropdown selector untuk tile source
   - User preference storage
   - Fallback chain: Primary → Secondary → Tertiary

4. **Performance Monitoring**
   - Track tile load times
   - Memory usage monitoring
   - Auto-downgrade untuk device lemah

---

**Status**: Ready untuk implementasi  
**Estimated Time**: 
- Quick Fixes: 15 menit
- Enhanced: 30 menit  
- Advanced: 1 jam

**Next Step**: Beri tahu saya mode mana yang ingin diperbaiki dulu (Satelit / Kontur / 3D / Semua)

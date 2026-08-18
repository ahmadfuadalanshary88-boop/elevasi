# Solusi: Deploy Tidak Menunjukkan Perubahan Terakhir

## Masalah
Setelah deploy, perubahan kode tidak terlihat di browser. Masih menampilkan versi lama.

## Root Cause
**Browser Cache** - Browser menyimpan versi lama dari file HTML, CSS, dan JavaScript.

Aplikasi ini **TIDAK menggunakan Service Worker**, jadi masalahnya murni browser cache.

## Solusi Untuk User (Yang Akses Website)

### Metode 1: Hard Refresh (Paling Mudah)
**Windows/Linux:**
```
Ctrl + F5
atau
Ctrl + Shift + R
```

**Mac:**
```
Cmd + Shift + R
```

**Chrome/Edge - Force Reload:**
```
1. Buka DevTools (F12)
2. Klik kanan tombol refresh
3. Pilih "Empty Cache and Hard Reload"
```

### Metode 2: Clear Cache Manual
**Chrome/Edge:**
```
1. F12 → Application tab
2. Storage → Clear site data
3. Centang "Cached images and files"
4. Click "Clear site data"
5. Refresh (F5)
```

**Firefox:**
```
1. Ctrl + Shift + Delete
2. Pilih "Cache"
3. Time range: "Everything"
4. Clear data
5. Refresh (F5)
```

### Metode 3: Private/Incognito Mode
```
Ctrl + Shift + N (Chrome/Edge)
Ctrl + Shift + P (Firefox)
```

Buka website di private mode untuk test tanpa cache.

## Solusi Untuk Developer (Anda)

### Metode 1: Cache Busting dengan Query String

Tambahkan timestamp atau version number ke file references:

**index.html:**
```html
<!-- ❌ Tanpa cache busting -->
<script src="wilayah.js"></script>

<!-- ✅ Dengan cache busting -->
<script src="wilayah.js?v=3.3.2"></script>
<script src="wilayah.js?t=20260818"></script>
```

Setiap kali deploy, update version number atau timestamp.

### Metode 2: Meta Tags untuk Cache Control

Tambahkan di `<head>` index.html:

```html
<!-- Disable cache untuk HTML -->
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
```

⚠️ **Warning:** Ini akan memaksa browser selalu download file baru. Bagus untuk development, tidak optimal untuk production.

### Metode 3: Add Service Worker (Recommended untuk Production)

Buat file `sw.js`:

```javascript
const CACHE_VERSION = 'v3.3.2';  // ← Update setiap deploy
const CACHE_NAME = 'peta-elevasi-' + CACHE_VERSION;

const urlsToCache = [
  '/',
  '/index.html',
  '/wilayah.js',
  '/wilayah_osm.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

// Install - cache all files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())  // Activate immediately
  );
});

// Activate - delete old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch - network first, fallback to cache
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Clone response for cache
        const responseClone = response.clone();
        caches.open(CACHE_NAME)
          .then(cache => cache.put(event.request, responseClone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
```

**Register service worker di index.html:**

```html
<script>
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('✓ Service Worker registered'))
      .catch(err => console.error('✗ SW registration failed:', err));
  });
}
</script>
```

**Setiap deploy:**
1. Update `CACHE_VERSION` di `sw.js` (misal: 'v3.3.3')
2. Deploy semua file
3. User yang reload akan otomatis dapat versi terbaru

### Metode 4: .htaccess untuk Apache (Server-side)

Jika hosting menggunakan Apache, buat `.htaccess`:

```apache
# Disable cache untuk HTML
<FilesMatch "\.(html|htm)$">
  Header set Cache-Control "no-cache, no-store, must-revalidate"
  Header set Pragma "no-cache"
  Header set Expires 0
</FilesMatch>

# Cache JavaScript/CSS dengan ETags
<FilesMatch "\.(js|css)$">
  Header set Cache-Control "max-age=86400, must-revalidate"
</FilesMatch>

# Cache images longer
<FilesMatch "\.(jpg|jpeg|png|gif|ico|svg)$">
  Header set Cache-Control "max-age=2592000"
</FilesMatch>
```

### Metode 5: Update Manifest Version

Edit `manifest.json`:

```json
{
  "name": "Peta Elevasi Indonesia",
  "short_name": "Peta Elevasi",
  "version": "3.3.2",  // ← Update setiap deploy
  "start_url": "/?v=3.3.2",  // ← Cache busting
  // ...
}
```

## Implementasi Tercepat (Recommended)

**Option A: Cache Busting dengan Version Number**

Tambahkan di `index.html` setelah `<head>`:

```html
<!-- Cache Control & Version -->
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
<meta name="version" content="3.3.2">
```

Dan update script tags:

```html
<script src="wilayah.js?v=3.3.2"></script>
<script src="wilayah_osm.js?v=3.3.2"></script>
```

**Setiap deploy:** Update version number (3.3.2 → 3.3.3).

**Option B: Service Worker (Better Long-term)**

Gunakan Metode 3 di atas. Setiap deploy tinggal update `CACHE_VERSION`.

## Testing Setelah Deploy

### 1. Cek Console Version
Tambahkan di index.html:

```javascript
console.log('═══════════════════════════════════════');
console.log('Peta Elevasi Indonesia');
console.log('Version: 3.3.2');
console.log('Build Date: 2026-08-18');
console.log('═══════════════════════════════════════');
```

Setelah deploy, buka console (F12) dan cek version number yang muncul.

### 2. Cek Network Tab
```
F12 → Network tab → Refresh
```

Cek kolom "Size":
- **from disk cache** atau **from memory cache** → Versi lama (cached)
- **Angka ukuran file** (misal: 245 KB) → Downloaded dari server (versi baru)

### 3. Cek Timestamp File
Di browser, view source (Ctrl+U) dan cek comment timestamp jika ada.

## Quick Fix SEKARANG

Untuk memaksa user dapat update tanpa menunggu:

**1. Tambahkan Alert di index.html** (temporary):

```html
<script>
// Force reload jika versi lama terdeteksi
const EXPECTED_VERSION = '3.3.2';
const storedVersion = localStorage.getItem('app-version');

if (storedVersion !== EXPECTED_VERSION) {
  console.log('Version mismatch! Forcing reload...');
  localStorage.setItem('app-version', EXPECTED_VERSION);
  window.location.reload(true);  // Hard reload
}
</script>
```

Letakkan di paling atas `<body>` setelah tag pembuka.

**2. Atau Display Version Badge:**

Tambahkan di header aplikasi:

```html
<div style="position:fixed;bottom:10px;right:10px;background:rgba(0,0,0,0.7);
            color:white;padding:4px 8px;border-radius:4px;font-size:10px;z-index:9999;">
  v3.3.2
</div>
```

User bisa cek apakah mereka dapat versi terbaru.

## Deployment Checklist

Setiap kali deploy:

- [ ] Update version number di console.log
- [ ] Update version di cache busting query string
- [ ] Update CACHE_VERSION di sw.js (jika pakai)
- [ ] Clear browser cache sendiri dulu (test)
- [ ] Deploy ke server
- [ ] Test di private/incognito mode
- [ ] Instruksikan user untuk hard refresh (Ctrl+F5)

## Summary

**Root cause:** Browser cache menyimpan versi lama.

**Quick fix untuk user:** Ctrl + F5 (hard refresh).

**Long-term fix untuk developer:**
1. Cache busting dengan version query string
2. Service worker dengan cache version control
3. Meta tags Cache-Control untuk disable HTML cache

**Recommended:** Implementasikan Option A (cache busting) SEKARANG, lalu Option B (service worker) untuk production.

---

**Dibuat:** 2026-08-18  
**Untuk:** Peta Elevasi Indonesia v3.3.2

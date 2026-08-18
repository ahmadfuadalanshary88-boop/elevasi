# Deploy Checklist - Peta Elevasi

## Sebelum Deploy

### 1. Update Version Number
- [ ] Update di `<meta name="version" content="3.3.2-YYYYMMDD">`
- [ ] Update di `<span id="version-badge">v3.3.2 🟢</span>`
- [ ] Update di console.log: `Version: 3.3.2-YYYYMMDD (LATEST)`

### 2. Test Lokal
```bash
# Run local server
python -m http.server 8080

# Atau double-click:
START-SERVER.bat
```

Test di browser:
- [ ] Hard refresh (Ctrl+F5)
- [ ] Cek console untuk version number
- [ ] Test semua fitur yang diubah

### 3. Verify Changes
- [ ] Mode Satelit zoom 22 works
- [ ] Mode switching (Satelit/Kontur/3D) works
- [ ] Tombol Layer di 3D works
- [ ] Tombol Tutup di 3D works
- [ ] No console errors

## Saat Deploy

### 1. Upload Files
Upload ke hosting:
- `index.html` (modified)
- `manifest.json`
- `wilayah.js`
- `wilayah_osm.js`
- Semua file assets (icons, etc)

### 2. Verify Upload
- [ ] Check file size matches local
- [ ] Check timestamp updated
- [ ] Check file permissions (644 untuk files, 755 untuk folders)

## Setelah Deploy

### 1. Test di Private/Incognito Mode
**Chrome/Edge:**
```
Ctrl + Shift + N
```

**Firefox:**
```
Ctrl + Shift + P
```

Navigate ke website dan test.

### 2. Clear Cache & Test Normal Mode
**Method 1: DevTools**
```
1. F12 (Open DevTools)
2. Right-click refresh button
3. "Empty Cache and Hard Reload"
```

**Method 2: Manual Clear**
```
1. F12 → Application tab
2. Storage → Clear site data
3. Refresh (F5)
```

### 3. Check Console Version
```javascript
// Expected output:
🗺️  PETA ELEVASI INDONESIA
Version: 3.3.2-20260818 (LATEST)
Build Date: 2026-08-18
```

### 4. Check Version Badge
Lihat di header website:
```
v3.3.2 🟢
```

Hover untuk lihat full info.

### 5. Check Network Tab
```
F12 → Network → Refresh
```

File `index.html` harus show:
- Status: 200 OK
- Size: **Angka ukuran** (bukan "from cache")

## Troubleshooting

### Masalah: Versi Lama Masih Muncul

**Solution 1: Force Clear Cache**
```
Chrome/Edge: Ctrl + Shift + Delete
  → Time range: "All time"
  → Check "Cached images and files"
  → Clear data
```

**Solution 2: Hard Refresh**
```
Ctrl + F5 (atau Ctrl + Shift + R)
```

**Solution 3: Private Mode**
```
Test di Incognito/Private mode
```

### Masalah: Console Masih Show Versi Lama

Berarti browser masih load cache. Coba:

1. **Disable cache di DevTools:**
   ```
   F12 → Network tab → ✓ Disable cache
   Refresh
   ```

2. **Clear Service Worker (jika ada):**
   ```
   F12 → Application → Service Workers
   Click "Unregister"
   ```

3. **Clear Storage:**
   ```
   F12 → Application → Storage
   Click "Clear site data"
   ```

### Masalah: File Uploaded Tapi Tidak Berubah

Kemungkinan:
1. File tidak ter-upload penuh → Re-upload
2. Server cache → Wait 5-10 minutes atau restart server
3. CDN cache → Purge CDN cache di control panel hosting

## User Instructions

Jika user komplain "tidak ada perubahan", instruksikan:

### Windows/Linux:
```
Tekan: Ctrl + F5
```

### Mac:
```
Tekan: Cmd + Shift + R
```

### Mobile:
**Android Chrome:**
```
1. Menu (⋮) → Settings
2. Privacy → Clear browsing data
3. Cached images and files
4. Clear data
```

**iOS Safari:**
```
1. Settings → Safari
2. Clear History and Website Data
```

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 3.3.2-20260818 | 2026-08-18 | Fixed: Satelit zoom 22, mode switching, 3D controls |
| 3.3.2 | 2026-08-15 | Performance & UX improvements |
| 3.3.1 | Earlier | Map display fixes |

## Next Deploy

Untuk deploy berikutnya:
1. Increment version: 3.3.2 → 3.3.3
2. Update date: 20260818 → 20260819
3. Update changelog di console.log
4. Follow checklist ini lagi

---

## Quick Commands

**Local test:**
```bash
python -m http.server 8080
```

**Clear cache (Windows):**
```
CLEAR-CACHE-AND-TEST.bat
```

**Check version:**
```
Open website → F12 → Check console
```

**Force update for user:**
```
Ctrl + F5
```

---

**Last Updated:** 2026-08-18  
**For:** Peta Elevasi Indonesia v3.3.2

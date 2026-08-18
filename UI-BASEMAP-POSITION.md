# UI Update: Basemap Control Position

## Perubahan
Pindahkan basemap control (tombol mode peta) dari **kiri bawah** ke **kanan bawah**.

## Alasan
- Lebih standar: Kebanyakan aplikasi peta meletakkan layer switcher di kanan
- Menghindari konflik dengan zoom control di kiri atas
- Lebih ergonomis untuk user yang menggunakan mouse di kanan

## Before vs After

### Before:
```
┌─────────────────────────────────┐
│                                 │
│ [+] Zoom                        │
│ [-]                             │
│                                 │
│                                 │
│                                 │
│                                 │
│ [🗺️ Peta]                       │
│ [🛰 Satelit]                    │
│ [📈 Kontur]                     │
│ [🗻 3D]                          │
└─────────────────────────────────┘
```

### After:
```
┌─────────────────────────────────┐
│                                 │
│ [+] Zoom                        │
│ [-]                             │
│                                 │
│                                 │
│                                 │
│                         [🗺️ Peta] │
│                      [🛰 Satelit] │
│                       [📈 Kontur] │
│                          [🗻 3D] │
└─────────────────────────────────┘
  © OpenStreetMap (attribution)
```

## Implementation

**File:** `index.html`

### CSS Changes:

```css
/* Before */
#basemap-ctrl {
  position: absolute;
  bottom: 12px;
  left: 10px;      /* ← Kiri */
  z-index: 900;
  /* ... */
}

/* After */
#basemap-ctrl {
  position: absolute;
  bottom: 32px;    /* ← Raised untuk avoid attribution */
  right: 10px;     /* ← Kanan */
  z-index: 900;
  /* ... */
}
```

### Mobile CSS Changes:

```css
/* Before */
@media (max-width: 768px) {
  #basemap-ctrl {
    bottom: 10px;
    left: 8px;      /* ← Kiri */
  }
}

/* After */
@media (max-width: 768px) {
  #basemap-ctrl {
    bottom: 28px;   /* ← Raised untuk mobile */
    right: 8px;     /* ← Kanan */
  }
}
```

## Technical Notes

### Z-Index Layering:
```
Leaflet Attribution Control: z-index 1000 (default)
Basemap Control:             z-index 900
Leaflet Zoom Control:        z-index 1000 (default)
```

Basemap control tetap di bawah Leaflet controls untuk menghindari konflik.

### Bottom Margin:
- Desktop: `bottom: 32px` - cukup ruang untuk attribution text (~20px height)
- Mobile: `bottom: 28px` - attribution lebih kecil di mobile

### Leaflet Attribution Control:
Default position: `bottom-right`
Default height: ~20px
Default content: "© OpenStreetMap contributors" + tile provider attribution

Control basemap dinaikkan 32px dari bottom agar tidak overlap dengan attribution.

## Layout Elements di Kanan Bawah:

```
┌─────────────────────────┐
│                         │
│                 [🗺️ Peta] │  ← bottom: 32px, right: 10px
│              [🛰 Satelit] │
│               [📈 Kontur] │
│                  [🗻 3D] │
│                         │
└─────────────────────────┘
  © OpenStreetMap         ← bottom: 0, right: 0 (Leaflet default)
```

## Responsive Behavior

### Desktop (> 768px):
- Basemap buttons: vertical stack
- Position: bottom-right
- Gap between buttons: 4px
- Margin from edge: 10px right, 32px bottom

### Mobile (≤ 768px):
- Basemap buttons: tetap vertical stack (tidak berubah)
- Position: bottom-right
- Margin from edge: 8px right, 28px bottom (lebih compact)

## Testing

### Desktop:
1. Resize browser window
2. Check basemap control tetap di kanan bawah
3. Check tidak overlap dengan attribution
4. Check tidak overlap dengan zoom control

### Mobile:
1. Open di mobile device atau mobile emulator
2. Check basemap control tetap visible
3. Check tidak terlalu dekat dengan edge
4. Check dapat di-tap dengan mudah (touch target cukup besar)

### Edge Cases:
1. **Peta dengan custom attribution yang panjang:**
   - Attribution akan wrap atau extend, tapi basemap control tetap di atas
   
2. **Multiple tile layers dengan attribution:**
   - Attribution text bisa lebih panjang, basemap control tetap aman di 32px

## User Impact

**Positive:**
- Lebih intuitif untuk user yang familiar dengan Google Maps / Mapbox
- Tidak menghalangi area data di kiri (legend, markers, dll)
- Lebih mudah diakses untuk right-handed users

**Negative:**
- User yang sudah terbiasa dengan posisi lama mungkin perlu adjust (minimal)

## Rollback

Jika perlu rollback:

```css
#basemap-ctrl {
  bottom: 12px;
  left: 10px;     /* Kembalikan ke kiri */
}

@media (max-width: 768px) {
  #basemap-ctrl {
    bottom: 10px;
    left: 8px;     /* Kembalikan ke kiri */
  }
}
```

## Version

**Added in:** v3.3.2-20260818
**File modified:** index.html (CSS section, lines ~807-822)

---

**Dibuat:** 2026-08-18  
**Perubahan:** Basemap control position: left → right

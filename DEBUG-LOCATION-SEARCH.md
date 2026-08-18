# Debug Guide: Location Search Testing

## Issues Identified

### 1. WebSocket Error (Harmless)
```
WebSocket connection to 'ws://127.0.0.1:3001/...' failed: Error during WebSocket handshake: Unexpected response code: 400
```

**Cause:** VS Code Live Preview extension trying to inject hot-reload script.  
**Impact:** None - this doesn't affect your application.  
**Solution:** Ignore it, or stop Live Preview if it bothers you.

---

### 2. Location Search Test Requires Active Region

When you run `window._lokasiSearch.test("masjid")`, the function checks for an active region first:

```javascript
if (!currentFeature || !boundaryLayer) {
  console.warn('Tidak ada area aktif untuk pencarian lokasi');
  return;
}
```

**Why?** The location search uses the selected region's bounding box to limit Nominatim API results.

---

## Solutions

### Option 1: Select Region First (Recommended)

1. Open the application in browser
2. Select a region from "Wilayah Analisis" dropdown (e.g., "KOTA SURABAYA")
3. Open browser console (F12)
4. Run the test:
   ```javascript
   window._lokasiSearch.test("masjid")
   ```

### Option 2: Use New Test Functions (No Region Required)

I've added enhanced testing functions:

#### A. Test with Manual Bounds
```javascript
// Test in Surabaya area (lat, lng bounds)
window._lokasiSearch.testWithBounds("masjid", -7.5, 112.5, -7.0, 113.0)
```

#### B. Check Module Status
```javascript
window._lokasiSearch.getStatus()
```

This shows:
- Module loaded: YES/NO
- Active region: YES/NO
- Boundary layer: YES/NO
- Search marker: YES/NO
- Panel visible: YES/NO
- Current region name (if any)

---

## Enhanced Test Output

The new test function provides detailed feedback:

```javascript
window._lokasiSearch.test("masjid")
```

**Output:**
```
=== Testing Location Search ===
Query: masjid
Current Feature: NO
Boundary Layer: NO
❌ TEST FAILED: Tidak ada wilayah aktif!
💡 Solusi: Pilih wilayah terlebih dahulu dari dropdown, atau gunakan testWithBounds()
```

**After selecting a region:**
```
=== Testing Location Search ===
Query: masjid
Current Feature: YES
Boundary Layer: YES
✅ Prerequisites OK, fetching suggestions...
Found 15 suggestions in active area
```

---

## Testing Examples

### Test 1: Mosques in Surabaya
```javascript
// Manual bounds test (no region selection needed)
window._lokasiSearch.testWithBounds("masjid", -7.5, 112.5, -7.0, 113.0)
```

### Test 2: Government Offices in Jakarta
```javascript
// Manual bounds test for Jakarta
window._lokasiSearch.testWithBounds("kantor bupati", -6.5, 106.5, -6.0, 107.0)
```

### Test 3: Coordinates Search
```javascript
// This should work without active region (coordinate parsing)
// Format: degrees, minutes, seconds
window._lokasiSearch.testWithBounds('7°18\'45"S 112°44\'15"E', -8, 112, -7, 113)
```

### Test 4: Check Status
```javascript
window._lokasiSearch.getStatus()
```

---

## API Reference

### Available Functions

| Function | Parameters | Description |
|----------|------------|-------------|
| `test(query)` | `query`: string | Test search with active region |
| `testWithBounds(query, lat1, lng1, lat2, lng2)` | `query`: string<br>`lat1, lng1, lat2, lng2`: numbers | Test search with manual bounds |
| `getStatus()` | none | Show module status and diagnostics |
| `isActive()` | none | Check if search panel is visible |
| `getMarker()` | none | Get current search marker object |
| `fetchSuggestions(query)` | `query`: string | Direct fetch (requires active region) |
| `hideSuggestions()` | none | Hide suggestion dropdown |

---

## Nominatim API Details

The location search uses OpenStreetMap's Nominatim API:

**Endpoint:**
```
https://nominatim.openstreetmap.org/search
```

**Parameters:**
- `format=json` - Response format
- `q=<query>` - Search query
- `bounded=1` - Restrict results to viewbox
- `viewbox=<west>,<south>,<east>,<north>` - Bounding box
- `limit=30` - Max results
- `addressdetails=1` - Include address breakdown

**Rate Limit:** 1 request per second (handled automatically with debouncing)

---

## Troubleshooting

### Problem: No results found
**Causes:**
1. Query too specific
2. Location doesn't exist in OSM database
3. Bounding box too small

**Solutions:**
- Try broader query (e.g., "masjid" instead of "masjid agung jami")
- Check OSM coverage: https://www.openstreetmap.org
- Expand bounding box

### Problem: Results outside region
**Cause:** Nominatim returns approximate results

**Solution:** Results are automatically filtered using polygon intersection check

### Problem: Slow response
**Cause:** Network latency or API rate limiting

**Solution:** Wait a few seconds between requests

---

## Changes Made

### File: `index.html`

**Enhanced `window._lokasiSearch` API:**

1. **Improved `test()` function:**
   - Added detailed logging
   - Shows prerequisites status
   - Returns boolean success/fail
   - Provides helpful error messages

2. **New `testWithBounds()` function:**
   - Test without selecting region
   - Direct Nominatim API call
   - Console table output for results

3. **New `getStatus()` function:**
   - Complete module diagnostics
   - Shows all relevant state
   - Helps debug issues

4. **Better console messages:**
   - Clear formatting with emojis
   - Multiple test examples
   - Helpful hints

---

## Quick Start

1. **Open the app** in browser
2. **Open console** (F12 or Ctrl+Shift+J)
3. **Run status check:**
   ```javascript
   window._lokasiSearch.getStatus()
   ```
4. **Test with manual bounds** (no region needed):
   ```javascript
   window._lokasiSearch.testWithBounds("masjid", -7.5, 112.5, -7.0, 113.0)
   ```
5. **Or select region first**, then:
   ```javascript
   window._lokasiSearch.test("masjid")
   ```

---

## Next Steps

If you want to make the location search work **without** requiring a region selection:

1. **Modify `_fetchLokasiSuggestions`** to use Indonesia's entire bbox when no region is active
2. **Add default bounds** (e.g., entire Java island)
3. **Show warning** that results may be less accurate

Let me know if you'd like me to implement this!

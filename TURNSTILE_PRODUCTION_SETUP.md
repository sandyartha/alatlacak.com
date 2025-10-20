# Cloudflare Turnstile - Production Only Setup

## Overview

Implementasi ini memastikan Cloudflare Turnstile hanya berjalan di production environment dan tidak di localhost/development.

## Fitur

✅ **Production Only**: Turnstile hanya aktif di production  
✅ **Localhost Detection**: Otomatis mendeteksi localhost dan development  
✅ **Development Mode**: Menggunakan dev token untuk testing  
✅ **Robust Detection**: Multiple checks untuk environment detection  
✅ **Graceful Fallback**: Tetap berfungsi tanpa captcha di development  

## Environment Detection

### Client-side (hlr-lookup.tsx)
```typescript
const isProduction = process.env.NODE_ENV === 'production';
const isLocalhost = typeof window !== 'undefined' && 
  (window.location.hostname === 'localhost' || 
   window.location.hostname === '127.0.0.1' || 
   window.location.hostname.startsWith('192.168.') ||
   window.location.hostname.startsWith('10.') ||
   window.location.hostname.startsWith('172.'));
const hasSiteKey = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
```

### Server-side (API routes)
```typescript
const isProduction = process.env.NODE_ENV === 'production';
const hasSecretKey = !!process.env.TURNSTILE_SECRET_KEY;
```

## Behavior

### Development Mode
- ❌ Turnstile script tidak dimuat
- ✅ Menggunakan dev token (`dev-token`)
- ✅ Menampilkan indicator "Development Mode - Captcha disabled"
- ✅ Form tetap berfungsi normal

### Production Mode
- ✅ Turnstile script dimuat
- ✅ Captcha verification aktif
- ✅ Menampilkan Turnstile widget
- ✅ Form disabled sampai captcha selesai

### Localhost (meskipun NODE_ENV=production)
- ❌ Turnstile script tidak dimuat
- ✅ Menggunakan dev token
- ✅ Menampilkan indicator "Localhost Mode - Captcha disabled"
- ✅ Form tetap berfungsi normal

## Environment Variables

### Required (Production)
```bash
TURNSTILE_SECRET_KEY=your_secret_key_here
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_site_key_here
```

### Optional (Development)
```bash
# Tidak perlu set di development
# Aplikasi akan otomatis menggunakan dev mode
```

## Testing

### Development Testing
1. Jalankan `npm run dev`
2. Buka `http://localhost:3000`
3. Verifikasi:
   - Tidak ada Turnstile widget
   - Menampilkan "Development Mode" indicator
   - Form berfungsi normal

### Production Testing
1. Deploy ke production
2. Buka domain production
3. Verifikasi:
   - Turnstile widget muncul
   - Form disabled sampai captcha selesai
   - Captcha verification bekerja

## Troubleshooting

### Turnstile muncul di localhost
- Pastikan menggunakan `npm run dev` (bukan build)
- Check `NODE_ENV` environment variable
- Restart development server

### Turnstile tidak muncul di production
- Pastikan `NEXT_PUBLIC_TURNSTILE_SITE_KEY` sudah set
- Check domain sudah terdaftar di Cloudflare Turnstile
- Check browser console untuk error

### Captcha verification gagal
- Pastikan `TURNSTILE_SECRET_KEY` sudah set
- Check server logs untuk error
- Pastikan request dari domain yang benar

## Code Structure

```
components/hlr-lookup.tsx
├── Environment detection logic
├── Turnstile script loading (production only)
├── Dev token simulation (development)
└── UI indicators

lib/captcha.ts
├── verifyCaptcha() function
├── Development mode handling
└── Production verification

app/api/hlr/lookup/route.ts
├── Server-side environment check
├── Captcha verification (production only)
└── Graceful fallback
```

## Security Notes

- Dev token hanya diterima di development mode
- Production tetap memerlukan valid captcha token
- Localhost detection mencegah bypass di production localhost
- Multiple environment checks untuk keamanan ekstra

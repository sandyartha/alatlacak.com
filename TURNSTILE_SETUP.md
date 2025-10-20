# Cloudflare Turnstile Setup Guide

## 1. Daftar di Cloudflare Dashboard

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Login atau daftar akun Cloudflare (gratis)
3. Pilih domain Anda atau buat domain baru untuk testing

## 2. Setup Turnstile

1. Di dashboard Cloudflare, pilih **Turnstile** dari menu sidebar
2. Klik **Add Site**
3. Isi form:
   - **Site name**: `HLR Lookup - alatlacak.com`
   - **Domain**: `alatlacak.com` (atau domain Anda)
   - **Widget mode**: `Managed` (recommended)
4. Klik **Create**

## 3. Dapatkan Keys

Setelah site dibuat, Anda akan mendapatkan:
- **Site Key** (public key)
- **Secret Key** (private key)

## 4. Setup Environment Variables

Tambahkan ke file `.env.local`:

```bash
# Cloudflare Turnstile
TURNSTILE_SECRET_KEY=your_secret_key_here
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_site_key_here
```

## 5. Deploy dan Test

1. Deploy aplikasi ke Vercel/production
2. Test captcha di production domain
3. Monitor di Cloudflare dashboard untuk analytics

## 6. Konfigurasi Lanjutan (Opsional)

### Widget Mode Options:
- **Managed**: Cloudflare mengatur semua (recommended)
- **Non-interactive**: Tidak ada interaksi user
- **Invisible**: Captcha tersembunyi

### Theme Options:
- `light`: Tema terang
- `dark`: Tema gelap  
- `auto`: Otomatis sesuai sistem

### Size Options:
- `normal`: Ukuran normal
- `compact`: Ukuran kompak

## 7. Monitoring

Di Cloudflare dashboard, Anda bisa melihat:
- Jumlah request
- Success rate
- Blocked requests
- Geographic distribution

## 8. Troubleshooting

### Captcha tidak muncul:
- Pastikan `NEXT_PUBLIC_TURNSTILE_SITE_KEY` sudah benar
- Check console browser untuk error
- Pastikan domain sudah terdaftar di Turnstile

### Verification gagal:
- Pastikan `TURNSTILE_SECRET_KEY` sudah benar
- Check server logs untuk error
- Pastikan request dari domain yang benar

## 9. Keuntungan Turnstile vs hCaptcha

✅ **Gratis tanpa batas**
✅ **Lebih cepat loading**
✅ **Tidak perlu registrasi terpisah**
✅ **Integrasi mudah dengan Cloudflare**
✅ **Analytics built-in**
✅ **Privacy-focused**

# Vercel Deployment Guide

## Environment Variables Setup

Setelah menghapus konfigurasi `env` dari `vercel.json`, Anda perlu mengatur environment variables langsung di Vercel Dashboard:

### 1. Buka Vercel Dashboard
1. Login ke [vercel.com](https://vercel.com)
2. Pilih project `alatlacak`
3. Pergi ke **Settings** → **Environment Variables**

### 2. Tambahkan Environment Variables

#### Database
- **Name**: `DATABASE_URL`
- **Value**: `postgresql://username:password@hostname:port/database`
- **Environment**: Production, Preview, Development

#### Cloudflare Turnstile (Opsional)
- **Name**: `TURNSTILE_SECRET_KEY`
- **Value**: `your_turnstile_secret_key_here`
- **Environment**: Production

- **Name**: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- **Value**: `your_turnstile_site_key_here`
- **Environment**: Production

### 3. Redeploy
Setelah menambahkan environment variables:
1. Pergi ke **Deployments**
2. Klik **Redeploy** pada deployment terbaru
3. Atau push commit baru ke GitHub

## Troubleshooting

### Error: "DATABASE_URL references Secret which does not exist"
- **Solusi**: Hapus konfigurasi `env` dari `vercel.json` dan set environment variables di dashboard Vercel

### Build Fails
- **Cek**: Environment variables sudah di-set dengan benar
- **Cek**: Database connection string valid
- **Cek**: Semua dependencies terinstall

### Database Connection Issues
- **Pastikan**: DATABASE_URL format benar
- **Pastikan**: Database server accessible dari Vercel
- **Pastikan**: Credentials valid

## File yang Diperbaiki

1. **vercel.json**: Dihapus konfigurasi `env` yang menyebabkan error
2. **Environment Variables**: Diatur langsung di Vercel Dashboard

## Next Steps

1. Set environment variables di Vercel Dashboard
2. Redeploy project
3. Test functionality di production

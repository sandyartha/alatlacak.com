# Environment Variables Setup Guide

## 🚨 **PENTING: Environment Variables TIDAK bisa dibuat di vercel.json!**

File `vercel.json` hanya untuk konfigurasi deployment, bukan untuk environment variables.

## 📋 **Cara Setup Environment Variables:**

### 1. **Di Vercel Dashboard (Production):**

1. **Login ke Vercel:**
   - Buka [vercel.com](https://vercel.com)
   - Login dengan akun Anda

2. **Pilih Project:**
   - Pilih project `alatlacak`

3. **Tambahkan Environment Variables:**
   - Pergi ke **Settings** → **Environment Variables**
   - Klik **Add New**
   - Isi dengan data berikut:

#### **DATABASE_URL (Required):**
- **Name**: `DATABASE_URL`
- **Value**: `postgresql://username:password@hostname:port/database`
- **Environment**: ✅ Production, ✅ Preview, ✅ Development

#### **TURNSTILE_SECRET_KEY (Optional):**
- **Name**: `TURNSTILE_SECRET_KEY`
- **Value**: `your_turnstile_secret_key_here`
- **Environment**: ✅ Production

#### **NEXT_PUBLIC_TURNSTILE_SITE_KEY (Optional):**
- **Name**: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- **Value**: `your_turnstile_site_key_here`
- **Environment**: ✅ Production

### 2. **Di Local Development (.env.local):**

Buat file `.env.local` di root project:

```bash
# Database (Required)
DATABASE_URL=postgresql://username:password@hostname:port/database

# Cloudflare Turnstile (Optional)
TURNSTILE_SECRET_KEY=your_turnstile_secret_key_here
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key_here

# Next.js
NODE_ENV=development
```

### 3. **Format Connection String Database:**

#### **Neon Database:**
```
postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require
```

#### **PostgreSQL:**
```
postgresql://username:password@hostname:5432/database
```

#### **Supabase:**
```
postgresql://postgres:password@db.xxx.supabase.co:5432/postgres
```

## 🔧 **Troubleshooting:**

### **Error: "No database connection string was provided to neon()"**
- ✅ Pastikan `DATABASE_URL` sudah di-set di Vercel Dashboard
- ✅ Pastikan format connection string benar
- ✅ Redeploy project setelah menambahkan environment variable

### **Error: "Environment variable has not been set"**
- ✅ Cek di Vercel Dashboard → Settings → Environment Variables
- ✅ Pastikan environment variable ada di Production
- ✅ Pastikan nama variable benar (case-sensitive)

### **Build Fails:**
- ✅ Cek semua environment variables sudah di-set
- ✅ Pastikan connection string database valid
- ✅ Test connection string di database client

## 📝 **Langkah-langkah Lengkap:**

1. **Set Environment Variables di Vercel Dashboard**
2. **Redeploy Project** (otomatis atau manual)
3. **Test di Production** - cek apakah error hilang
4. **Setup Local Development** dengan `.env.local`

## ⚠️ **Catatan Penting:**

- Environment variables di Vercel Dashboard hanya berlaku untuk deployment
- Untuk development lokal, gunakan file `.env.local`
- Jangan commit file `.env.local` ke Git (sudah di .gitignore)
- Pastikan connection string database accessible dari Vercel

## 🎯 **Next Steps:**

1. Set `DATABASE_URL` di Vercel Dashboard
2. Redeploy project
3. Test functionality di production
4. Setup `.env.local` untuk development lokal

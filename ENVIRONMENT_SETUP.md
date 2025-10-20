# Environment Setup Guide

## Development vs Production Configuration

### 🔧 Development Mode
- **Captcha**: Disabled (auto-simulated)
- **Rate Limiting**: Active (untuk testing)
- **Database**: Same as production
- **Logging**: Verbose

### 🚀 Production Mode
- **Captcha**: Active (Cloudflare Turnstile)
- **Rate Limiting**: Active
- **Database**: Production database
- **Logging**: Minimal

## Environment Variables

### Required for All Environments
```bash
# Database
DATABASE_URL=postgresql://username:password@hostname/database
```

### Development Only (.env.local)
```bash
# Development - Captcha disabled automatically
NODE_ENV=development
```

### Production Only (Vercel Environment Variables)
```bash
# Production - Captcha enabled
NODE_ENV=production

# Cloudflare Turnstile
TURNSTILE_SECRET_KEY=0x4AAAAAAABkMYinukE8nzQY4p1b2x3y4z5
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAABkMYinukE8nzQY4p1b2x3y4z5
```

## Setup Instructions

### 1. Development Setup
```bash
# 1. Copy environment template
cp .env.example .env.local

# 2. Add your database URL
echo "DATABASE_URL=your_neon_connection_string" >> .env.local

# 3. Start development server
npm run dev
```

### 2. Production Setup (Vercel)
```bash
# 1. Deploy to Vercel
vercel --prod

# 2. Add environment variables in Vercel Dashboard:
# - Go to Project Settings → Environment Variables
# - Add all production variables above
```

## Testing

### Development Testing
- ✅ Captcha widget tidak muncul
- ✅ Form bisa langsung submit
- ✅ Rate limiting tetap aktif
- ✅ Database queries normal

### Production Testing
- ✅ Captcha widget muncul
- ✅ Form disabled sampai captcha selesai
- ✅ Rate limiting aktif
- ✅ Captcha verification di server

## Troubleshooting

### Development Issues
```bash
# Check environment
echo $NODE_ENV  # Should be 'development'

# Check if captcha is disabled
# Look for: "🔧 Development Mode - Captcha disabled"
```

### Production Issues
```bash
# Check environment variables in Vercel
vercel env ls

# Check logs
vercel logs --follow
```

### Common Problems

1. **Captcha muncul di development**
   - Check `NODE_ENV` environment variable
   - Restart development server

2. **Captcha tidak muncul di production**
   - Check `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - Verify domain di Cloudflare dashboard

3. **Verification gagal di production**
   - Check `TURNSTILE_SECRET_KEY`
   - Verify domain di Cloudflare dashboard

## Security Notes

- ✅ Development: Captcha disabled untuk kemudahan testing
- ✅ Production: Captcha required untuk keamanan
- ✅ Rate limiting: Active di semua environment
- ✅ Database: Same security di semua environment

## Monitoring

### Development
- Console logs untuk debugging
- Network tab untuk API calls
- No captcha analytics

### Production
- Vercel function logs
- Cloudflare Turnstile analytics
- Rate limiting database logs


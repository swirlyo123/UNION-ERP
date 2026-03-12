# Environment Setup

Copy `.env.example` to `.env` in both `/frontend` and `/backend`. Never commit `.env` files.

---

## Backend `.env` variables

```
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/aluminium_wood_erp

# Auth
JWT_SECRET=your-strong-secret-here
JWT_EXPIRES_IN=7d
OTP_EXPIRY_MINUTES=5

# WhatsApp Business API
WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_PHONE_ID=your-phone-id
WHATSAPP_TOKEN=your-token

# Google Maps
GOOGLE_MAPS_API_KEY=your-key

# SMS (fallback OTP)
SMS_PROVIDER=twilio
TWILIO_ACCOUNT_SID=your-sid
TWILIO_AUTH_TOKEN=your-token
TWILIO_FROM_NUMBER=+973xxxxxxxx

# Storage (S3-compatible)
S3_ENDPOINT=your-endpoint
S3_BUCKET=aluminium-wood-docs
S3_ACCESS_KEY=your-key
S3_SECRET_KEY=your-secret

# App
PORT=4000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000

# BullMQ / Redis (for automation queues)
REDIS_URL=redis://localhost:6379
```

## Frontend `.env.local` variables

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_APP_NAME=AluminiumWood ERP
```

## Required services to run locally
- PostgreSQL 15+
- Redis 7+
- Node.js 20+

All can be started with: `docker-compose up`

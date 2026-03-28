# 🚀 Deployment Guide

## Quick Deployment

### Option 1: Vercel + Railway (Recommended)

#### 1. Deploy Backend to Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login to Railway
railway login

# In backend directory
cd backend

# Link to new Railway project
railway link

# Set environment variables
railway variables set ANTHROPIC_API_KEY=your_key

# Deploy
railway up

# Get your backend URL
railway domains  # Copy the URL
```

#### 2. Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# In frontend directory
cd frontend

# Deploy
vercel

# When prompted for environment variables:
# NEXT_PUBLIC_API_URL = https://your-railway-backend-url.railway.app
```

---

### Option 2: GitHub Actions CI/CD

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        run: |
          npm i -g @railway/cli
          cd backend
          railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}

  deploy-frontend:
    runs-on: ubuntu-latest
    needs: deploy-backend
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        run: |
          npm i -g vercel
          cd frontend
          vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
          VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
          VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Manual Deployment

### Deploy Backend (Any Cloud)

```bash
# Build
cd backend
pip install -r requirements.txt

# Run with Gunicorn
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app

# Or with Uvicorn directly
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Deploy Frontend (Any Static Host)

```bash
cd frontend
npm run build
# Output in .next/ directory

# Deploy to your host
# Examples:
# - aws s3 sync .next/ s3://bucket-name/
# - netlify deploy --prod --dir .next
# - gh-pages similar
```

---

## Docker Deployment

### Backend Dockerfile

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
    
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:8000

```

---

## Environment Setup for Production

### Backend (.env)
```
ANTHROPIC_API_KEY=sk-ant-xxxxx
FINNHUB_API_KEY=your_key (optional)
NEWSAPI_KEY=your_key (optional)
BACKEND_URL=https://your-backend-domain.com
FRONTEND_URL=https://your-frontend-domain.com
```

### Frontend (.env.production)
```
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

---

## Health Checks

Add to your deployment:

```bash
# Backend health check
curl https://your-backend/health

# Frontend health check
Navigate to https://your-frontend and check homepage loads
```

---

## Performance Optimization

### Frontend
- Next.js automatically optimizes builds
- Enable image optimization: `<Image />` component
- Use `next/dynamic` for code splitting

### Backend
- Use async/await for API calls
- Add caching for signals (30-second TTL)
- Use connection pooling for databases

---

## Security Checklist

- [ ] .env files not committed to Git
- [ ] CORS properly configured
- [ ] API rate limiting enabled
- [ ] HTTPS enforced
- [ ] API keys rotated regularly
- [ ] OWASP top 10 vulnerabilities addressed

---

**Ready to ship! 🚀**

# SafeVision AI - Deployment Guide

## 🚀 Quick Start

### 1. Local Development

```bash
# Install dependencies
npm install
# or
bun install

# Set up environment
cp .env.example .env.local

# Initialize database
npx prisma db push

# Start development server
npm run dev
# or
bun run dev
```

Visit `http://localhost:3000` to see the application.

## 🌐 Cloud Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/safevision-ai.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables:
     ```
     DATABASE_URL="file:./dev.db"
     NODE_ENV="production"
     NEXTAUTH_URL="https://your-domain.vercel.app"
     NEXTAUTH_SECRET="your-secret-here"
     ```
   - Deploy automatically

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 🐳 Docker Deployment

### Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  safevision-ai:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=file:./dev.db
      - NODE_ENV=production
    volumes:
      - ./data:/app/data
```

## 🔧 Environment Configuration

### Production Variables

Create `.env.production`:

```env
DATABASE_URL="file:./prod.db"
NODE_ENV="production"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"
```

### Database Setup

For production, consider using PostgreSQL:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/safevision_ai"
```

Initialize the database:

```bash
npx prisma db push
```

## 📊 Monitoring & Logging

### Application Logs

```bash
# View development logs
tail -f dev.log

# View production logs
tail -f server.log
```

### Database Monitoring

```bash
# View database
npx prisma studio
```

## 🔒 Security Configuration

### Environment Variables

- Use strong, unique secrets
- Never commit sensitive data to git
- Use HTTPS in production
- Configure CORS properly

### Database Security

- Use strong passwords
- Enable SSL for database connections
- Regular backups
- Monitor for unusual activity

## 🚨 Performance Optimization

### Build Optimization

```bash
# Analyze build size
npm run build -- --analyze

# Optimize images
npm install sharp
```

### Caching

- Configure proper cache headers
- Use CDN for static assets
- Implement API caching strategies

## 🔄 Maintenance

### Regular Tasks

```bash
# Update dependencies
npm update

# Run database migrations
npx prisma migrate deploy

# Clean up old data
npx prisma db execute --stdin < cleanup.sql
```

### Backup Strategy

```bash
# Database backup
cp prisma/dev.db backups/safevision-ai-$(date +%Y%m%d).db

# Complete project backup
tar -czf safevision-ai-backup-$(date +%Y%m%d).tar.gz .
```

## 📱 Mobile Deployment

For mobile apps, consider:
- PWA (Progressive Web App) capabilities
- Responsive design testing
- Touch interface optimization
- Performance on mobile networks

## 🌐 Alternative Platforms

### Netlify

```bash
# Build command
npm run build

# Output directory
.next

# Environment variables
DATABASE_URL, NODE_ENV, NEXTAUTH_URL, NEXTAUTH_SECRET
```

### AWS

Use AWS Amplify or deploy to EC2 with the following setup:

```bash
# Install Node.js
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install dependencies
npm install

# Build and start
npm run build
npm start
```

## 🚀 CI/CD

### GitHub Actions

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - name: Deploy to Vercel
        uses: vercel/action@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   npm run build
   ```

2. **Database Connection**
   ```bash
   # Check database URL
   echo $DATABASE_URL
   npx prisma db push
   ```

3. **WebSocket Issues**
   - Check if the mock WebSocket is working
   - Verify network connectivity
   - Check browser console for errors

### Performance Issues

- Optimize images and assets
- Use code splitting
- Implement proper caching
- Monitor memory usage

---

**Need help?** Check the documentation or create an issue in the repository.
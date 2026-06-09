# SafeVision AI - Deployment Guide

## Vercel Deployment

### Prerequisites

1. Git repository (GitHub, GitLab, etc.)
2. Vercel account
3. Project pushed to Git repository

### Steps to Deploy on Vercel

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your Git repository
   - Click "Deploy"

3. **Environment Variables**
   In the Vercel dashboard, add these environment variables:
   ```
   DATABASE_URL=file:./db/custom.db
   NODE_ENV=production
   ```

4. **Build Command**
   ```
   bun run build
   ```

5. **Output Directory**
   ```
   .next/standalone
   ```

6. **Install Command**
   ```
   bun install --production
   ```

### Alternative: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Production deployment
vercel --prod
```

## Manual Deployment

### Build for Production

```bash
# Install dependencies
bun install

# Build the application
bun run build

# Start production server
bun run start
```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json bun.lock* ./

# Install dependencies
RUN bun install --production

# Copy application code
COPY . .

# Build the application
RUN bun run build

# Expose port
EXPOSE 3000

# Start the application
CMD ["bun", "run", "start"]
```

## Production Considerations

### Database

1. **SQLite**: For production, consider using PostgreSQL or MySQL
2. **Database URL**: Use a production database URL
3. **Connection Pooling**: Configure appropriate connection settings

### WebSocket Service

The WebSocket service needs to be deployed separately:

```bash
# Build WebSocket service
cd mini-services/websocket-service
bun install
bun run build

# Start WebSocket service
bun run start
```

### Environment Variables

Create a `.env.production` file:

```env
DATABASE_URL="your-production-database-url"
NODE_ENV="production"
WEBSOCKET_URL="your-websocket-url"
API_BASE_URL="your-production-url"
```

### Performance Optimization

1. **Static Assets**: Use a CDN for static assets
2. **Caching**: Implement proper caching strategies
3. **Monitoring**: Set up application monitoring
4. **Logging**: Configure logging for production

### Security

1. **HTTPS**: Ensure HTTPS is enabled
2. **Environment Variables**: Secure sensitive data
3. **Database Security**: Use secure database connections
4. **Authentication**: Implement proper authentication

## Troubleshooting

### Common Issues

1. **Build Errors**: Check dependencies and Node.js version
2. **Database Connection**: Verify database URL and permissions
3. **WebSocket Issues**: Ensure WebSocket service is running
4. **Environment Variables**: Check all required variables are set

### Logs

```bash
# Check build logs
cat .next/standalone/server.log

# Check server logs
cat server.log
```

### Debug Mode

```bash
# Enable debug mode
export DEBUG=true
bun run start
```

## Support

For deployment issues:
1. Check the Vercel dashboard for logs
2. Verify environment variables
3. Check database connectivity
4. Review the deployment guide

## Monitoring

After deployment:
1. Monitor application performance
2. Check error rates
3. Monitor database queries
4. Track WebSocket connections
# Deployment Guide - Expert Network Platform

Complete guide to deploying the Expert Network Platform to production.

## Pre-Deployment Checklist

- [ ] All 3 apps tested locally
- [ ] Environment variables configured
- [ ] Database migrated (if using production DB)
- [ ] SSL certificates ready
- [ ] Analytics configured
- [ ] Error tracking set up
- [ ] Monitoring configured
- [ ] Backup strategy in place
- [ ] Security audit completed
- [ ] Performance optimized

## Vercel Deployment (Recommended)

### Prerequisites

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Link projects**
   ```bash
   cd apps/client && vercel link
   cd apps/expert && vercel link
   cd apps/ops && vercel link
   ```

### Deploy All Apps

#### Option 1: Individual Deployment

```bash
# Deploy Client Portal
cd apps/client
vercel deploy --prod

# Deploy Expert Portal
cd ../expert
vercel deploy --prod

# Deploy Ops Dashboard
cd ../ops
vercel deploy --prod
```

#### Option 2: Using Root Package Script

```bash
# Create deployment script
pnpm build
pnpm -r deploy --prod
```

### Environment Variables on Vercel

For each app, set in Vercel Dashboard → Settings → Environment Variables:

**Common Variables:**
```
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
NODE_ENV=production
```

**Client App:**
```
NEXT_PUBLIC_API_URL=https://api.expertnetwork.io
NEXT_PUBLIC_EXPERT_API_URL=https://expert-api.expertnetwork.io
NEXT_PUBLIC_OPS_API_URL=https://ops-api.expertnetwork.io
NEXT_PUBLIC_ENABLE_PAYMENTS=true
NEXT_PUBLIC_STRIPE_KEY=pk_live_xxxx
```

**Expert App:**
```
NEXT_PUBLIC_API_URL=https://api.expertnetwork.io
NEXT_PUBLIC_ENABLE_PAYMENTS=true
NEXT_PUBLIC_STRIPE_KEY=pk_live_xxxx
```

**Ops Dashboard:**
```
NEXT_PUBLIC_API_URL=https://api.expertnetwork.io
DATABASE_URL=postgresql://user:pass@host:5432/expert_network
STRIPE_SECRET_KEY=sk_live_xxxx
ADMIN_EMAIL=admin@expertnetwork.io
```

### Custom Domains

1. **Client Portal**
   - Add domain: `app.expertnetwork.io`
   - Configure DNS CNAME to Vercel

2. **Expert Portal**
   - Add domain: `expert.expertnetwork.io`
   - Configure DNS CNAME to Vercel

3. **Ops Dashboard**
   - Add domain: `ops.expertnetwork.io`
   - Configure DNS CNAME to Vercel

## Docker Deployment

### Build Docker Images

```bash
# Client Portal
cd apps/client
docker build -t expertnetwork-client:latest .

# Expert Portal
cd ../expert
docker build -t expertnetwork-expert:latest .

# Ops Dashboard
cd ../ops
docker build -t expertnetwork-ops:latest .
```

### Docker Compose

```yaml
version: '3.8'

services:
  # Database
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: expert_network
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  # Cache
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  # Client Portal
  client:
    image: expertnetwork-client:latest
    environment:
      NEXT_PUBLIC_API_URL: http://springboot:8080
      NEXT_PUBLIC_ACTIVE_PHASES: phase1,phase2,phase3
    ports:
      - "3000:3000"
    depends_on:
      - springboot

  # Expert Portal
  expert:
    image: expertnetwork-expert:latest
    environment:
      NEXT_PUBLIC_API_URL: http://springboot:8080
      NEXT_PUBLIC_ACTIVE_PHASES: phase1,phase2,phase3
    ports:
      - "3001:3000"
    depends_on:
      - springboot

  # Ops Dashboard
  ops:
    image: expertnetwork-ops:latest
    environment:
      NEXT_PUBLIC_API_URL: http://springboot:8080
      DATABASE_URL: postgresql://admin:${DB_PASSWORD}@postgres:5432/expert_network
      NEXT_PUBLIC_ACTIVE_PHASES: phase1,phase2,phase3
    ports:
      - "3002:3000"
    depends_on:
      - postgres
      - springboot

  # SpringBoot Backend
  springboot:
    image: expertnetwork-backend:latest
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/expert_network
      SPRING_DATASOURCE_USERNAME: admin
      SPRING_DATASOURCE_PASSWORD: ${DB_PASSWORD}
      SPRING_REDIS_HOST: redis
    ports:
      - "8080:8080"
    depends_on:
      - postgres
      - redis

  # Python AI Service
  python-ai:
    image: expertnetwork-ai:latest
    environment:
      DATABASE_URL: postgresql://admin:${DB_PASSWORD}@postgres:5432/expert_network
      FLASK_ENV: production
    ports:
      - "5000:5000"
    depends_on:
      - postgres

volumes:
  postgres_data:
```

### Deploy with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Kubernetes Deployment

### Prerequisites

1. Kubernetes cluster (GKE, EKS, AKS)
2. kubectl configured
3. Docker images in registry

### Create Kubernetes Manifests

```yaml
# k8s/namespace.yaml
apiVersion: v1
kind: Namespace
metadata:
  name: expertnetwork
```

```yaml
# k8s/client-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: client-app
  namespace: expertnetwork
spec:
  replicas: 3
  selector:
    matchLabels:
      app: client
  template:
    metadata:
      labels:
        app: client
    spec:
      containers:
      - name: client
        image: expertnetwork-client:latest
        ports:
        - containerPort: 3000
        env:
        - name: NEXT_PUBLIC_API_URL
          value: https://api.expertnetwork.io
        - name: NEXT_PUBLIC_ACTIVE_PHASES
          value: phase1,phase2,phase3
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
```

```yaml
# k8s/client-service.yaml
apiVersion: v1
kind: Service
metadata:
  name: client-service
  namespace: expertnetwork
spec:
  selector:
    app: client
  type: LoadBalancer
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
```

### Deploy to Kubernetes

```bash
# Create namespace
kubectl apply -f k8s/namespace.yaml

# Deploy apps
kubectl apply -f k8s/client-deployment.yaml
kubectl apply -f k8s/expert-deployment.yaml
kubectl apply -f k8s/ops-deployment.yaml

# Deploy services
kubectl apply -f k8s/client-service.yaml
kubectl apply -f k8s/expert-service.yaml
kubectl apply -f k8s/ops-service.yaml

# Check status
kubectl get deployments -n expertnetwork
kubectl get services -n expertnetwork

# View logs
kubectl logs -n expertnetwork deployment/client-app
```

## AWS Deployment

### Using Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize
eb init -p node.js-20 expert-network-client

# Create environment
eb create production

# Deploy
eb deploy

# View logs
eb logs
```

### Using CloudFront + S3

For static assets:

```bash
# Build static files
pnpm build

# Upload to S3
aws s3 sync out/ s3://expertnetwork-assets/

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id ABCDEFG1234567 \
  --paths "/*"
```

## Database Setup

### PostgreSQL on AWS RDS

1. Create RDS instance
2. Run migration scripts:

```bash
# Run database migrations
psql -h your-rds-endpoint.us-east-1.rds.amazonaws.com \
  -U admin \
  -d expert_network \
  -f scripts/schema.sql

psql -h your-rds-endpoint.us-east-1.rds.amazonaws.com \
  -U admin \
  -d expert_network \
  -f scripts/seed.sql
```

## SSL/TLS Configuration

### Automatic (Vercel)

Vercel automatically provisions SSL certificates via Let's Encrypt.

### Manual (Self-hosted)

```bash
# Using Let's Encrypt with Certbot
certbot certonly --standalone \
  -d app.expertnetwork.io \
  -d expert.expertnetwork.io \
  -d ops.expertnetwork.io

# Copy certificates to server
cp /etc/letsencrypt/live/app.expertnetwork.io/fullchain.pem /app/certs/
cp /etc/letsencrypt/live/app.expertnetwork.io/privkey.pem /app/certs/
```

## Monitoring & Logging

### Application Performance Monitoring (APM)

#### Sentry (Error Tracking)

1. Create Sentry project
2. Add to apps:

```typescript
// apps/client/app/layout.tsx
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
});
```

#### DataDog (Monitoring)

```typescript
// Monitor performance
import { StatsD } from 'node-dogstatistics';

const dogstatsd = new StatsD();

dogstatsd.timing('request.duration', duration);
dogstatsd.increment('requests.total');
```

### Logging

#### CloudWatch (AWS)

```bash
# Create log group
aws logs create-log-group --log-group-name /aws/expertnetwork/client

# Stream logs
aws logs tail /aws/expertnetwork/client --follow
```

## Performance Optimization

### CDN Configuration

```bash
# CloudFront Distribution for assets
aws cloudfront create-distribution \
  --origin-domain-name expertnetwork-assets.s3.amazonaws.com \
  --default-root-object index.html
```

### Caching Headers

```typescript
// apps/client/next.config.mjs
export default {
  headers: async () => {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

## Backup Strategy

### Automated Backups

```bash
# Daily backup script
#!/bin/bash
pg_dump -h $RDS_ENDPOINT -U $DB_USER expert_network | \
  gzip > backup-$(date +%Y%m%d).sql.gz

# Upload to S3
aws s3 cp backup-$(date +%Y%m%d).sql.gz \
  s3://expertnetwork-backups/
```

### Backup Retention

- Daily backups: 30 days
- Weekly backups: 3 months
- Monthly backups: 1 year

## Security Hardening

### HTTPS Enforcement

```yaml
# Vercel
redirects:
  - source: '/(.*)' 
    destination: 'https://app.expertnetwork.io/$1'
    permanent: true
```

### CORS Configuration

Ensure CORS only allows trusted origins:

```env
ALLOWED_ORIGINS=https://app.expertnetwork.io,https://expert.expertnetwork.io,https://ops.expertnetwork.io
```

### Rate Limiting

```typescript
// api/middleware/rate-limit.ts
import { Ratelimit } from '@upstash/ratelimit';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, '1 h'),
});

export async function middleware(request: NextRequest) {
  const { success } = await ratelimit.limit(request.ip || '');
  if (!success) {
    return new NextResponse('Rate limit exceeded', { status: 429 });
  }
}
```

## Post-Deployment

### Smoke Testing

```bash
# Test all endpoints
curl -X GET https://app.expertnetwork.io/api/health
curl -X GET https://expert.expertnetwork.io/api/health
curl -X GET https://ops.expertnetwork.io/api/health
```

### Health Checks

```typescript
// apps/client/app/api/health/route.ts
export async function GET() {
  return Response.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
}
```

### Monitoring Dashboard

Set up monitoring in:
- Vercel Analytics
- Sentry Dashboards
- CloudWatch Dashboards
- DataDog Dashboards

## Rollback Procedure

### Vercel Rollback

```bash
# View deployment history
vercel ls

# Rollback to previous deployment
vercel rollback
```

### Docker Rollback

```bash
# Revert to previous image tag
docker-compose down
docker-compose up -d -f docker-compose.v1.0.0.yml
```

---

**Your Expert Network Platform is ready for production!**

For support, refer to README.md and SETUP.md.

# Deployment Guide - Sunnah Companion Backend

Guide for deploying the Sunnah Companion GraphQL backend to production environments.

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors in logs
- [ ] Dependencies updated
- [ ] Environment variables configured
- [ ] Error handling tested
- [ ] Performance baseline established
- [ ] Security review completed
- [ ] Backup strategy planned

---

## 🌐 Deployment Platforms

### Heroku

**Step 1: Prepare**
```bash
# Create Procfile
echo "web: npm start" > Procfile

# Create app
heroku create sunnah-companion-api
```

**Step 2: Configure**
```bash
# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set PORT=8080
```

**Step 3: Deploy**
```bash
git push heroku main
```

**Step 4: Verify**
```bash
heroku open /graphql
heroku logs --tail
```

---

### Vercel

**Step 1: Prepare**
Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [{
    "src": "src/index.js",
    "use": "@vercel/node"
  }],
  "routes": [{
    "src": "/(.*)",
    "dest": "src/index.js"
  }]
}
```

**Step 2: Deploy**
```bash
npm i -g vercel
vercel
```

**Note:** Apollo Server v3 may require configuration adjustments for Vercel.

---

### DigitalOcean App Platform

**Step 1: Create app.yaml**
```yaml
name: sunnah-companion-api
services:
- name: api
  github:
    repo: your-github/sunnah-companion
    branch: main
  build_command: npm install
  run_command: npm start
  http_port: 4000
  envs:
  - key: NODE_ENV
    value: "production"
```

**Step 2: Deploy**
- Push to GitHub
- Connect repository on DigitalOcean
- Trigger deployment

---

### Docker Deployment

**Step 1: Create Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source
COPY src ./src

# Expose port
EXPOSE 4000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:4000/graphql', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start server
CMD ["npm", "start"]
```

**Step 2: Build & Run**
```bash
# Build
docker build -t sunnah-companion-api:latest .

# Run
docker run -p 4000:4000 -e NODE_ENV=production sunnah-companion-api:latest

# Push to registry
docker tag sunnah-companion-api:latest your-registry/sunnah-companion-api:latest
docker push your-registry/sunnah-companion-api:latest
```

---

### Kubernetes Deployment

**Step 1: Create k8s manifests**

deployment.yaml:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: sunnah-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: sunnah-api
  template:
    metadata:
      labels:
        app: sunnah-api
    spec:
      containers:
      - name: api
        image: your-registry/sunnah-companion-api:latest
        ports:
        - containerPort: 4000
        env:
        - name: NODE_ENV
          value: "production"
        resources:
          requests:
            cpu: 100m
            memory: 128Mi
          limits:
            cpu: 500m
            memory: 512Mi
        livenessProbe:
          httpGet:
            path: /graphql
            port: 4000
          initialDelaySeconds: 10
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /graphql
            port: 4000
          initialDelaySeconds: 5
          periodSeconds: 5
```

service.yaml:
```yaml
apiVersion: v1
kind: Service
metadata:
  name: sunnah-api-service
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 4000
  selector:
    app: sunnah-api
```

**Step 2: Deploy**
```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
kubectl get services
```

---

## 🔒 Production Configuration

### Environment Variables

Create `.env` for production:
```bash
# Server
NODE_ENV=production
PORT=4000

# Logging
LOG_LEVEL=warn

# API
API_VERSION=v1

# Future: Database
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/sunnah
# MONGODB_DB=sunnah_companion

# Future: Cache
# REDIS_URL=redis://redis-instance:6379

# Future: Monitoring
# SENTRY_DSN=https://...
```

### Server Security

**nginx Configuration (Reverse Proxy):**
```nginx
upstream api {
  server localhost:4000;
}

server {
  listen 80;
  server_name api.sunnahcompanion.com;

  # Redirect HTTP to HTTPS
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  server_name api.sunnahcompanion.com;

  # SSL certificates (use Let's Encrypt)
  ssl_certificate /etc/letsencrypt/live/api.sunnahcompanion.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/api.sunnahcompanion.com/privkey.pem;

  # Security headers
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-Frame-Options "DENY" always;
  add_header X-XSS-Protection "1; mode=block" always;

  # CORS
  add_header Access-Control-Allow-Origin "*" always;
  add_header Access-Control-Allow-Methods "GET, POST, OPTIONS" always;
  add_header Access-Control-Allow-Headers "Content-Type" always;

  location /graphql {
    proxy_pass http://api;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;

    # Rate limiting
    limit_req zone=api burst=100 nodelay;
  }

  location / {
    proxy_pass http://api;
  }
}

# Rate limiting zones
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
```

---

## 📊 Monitoring & Logging

### Application Logging

**Winston Setup (Example):**
```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

export default logger;
```

### Performance Monitoring

**Recommended Services:**
- New Relic
- Datadog
- CloudWatch (AWS)
- Stackdriver (GCP)

**Key Metrics:**
- Response time (p50, p95, p99)
- Error rate
- Query throughput
- Server resource usage

### Error Tracking

**Recommended Services:**
- Sentry
- Rollbar
- LogRocket

**Setup Example (Sentry):**
```javascript
import Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0
});

// In Apollo error handler
if (NODE_ENV === 'production') {
  Sentry.captureException(error);
}
```

---

## 🚀 Performance Optimization

### Database Connection Pooling (Future)
```javascript
// For MongoDB Sprint 2
const mongoOptions = {
  maxPoolSize: 10,
  minPoolSize: 2,
  socketTimeoutMS: 45000,
};

mongoose.connect(uri, mongoOptions);
```

### Query Caching
```javascript
// With Redis
const cache = new NodeCache({ stdTTL: 3600 });

function getCachedGuidance(context) {
  const cached = cache.get(context);
  if (cached) return cached;

  const data = service.getGuidance(context);
  cache.set(context, data);
  return data;
}
```

### Database Indexing (Future)
```javascript
// MongoDB indexes for common queries
db.sunnahguidance.createIndex({ context: 1 });
db.sunnahguidance.createIndex({ contextName: 1 });
```

---

## 📈 Scaling Strategy

### Vertical Scaling
1. Increase server resources (CPU, RAM)
2. Monitor bottlenecks
3. Adjust configuration

### Horizontal Scaling
```
┌─────────────────┐
│  Load Balancer  │
└────────┬────────┘
         │
    ┌────┼────┬────┐
    │    │    │    │
  ┌─▼─┐ │ ┌──▼──┐ │
  │API│ │ │ API │ │
  │ 1 │ │ │  2  │ │
  └───┘ │ └─────┘ │
        │         │
      ┌─▼─┐    ┌──▼──┐
      │API│    │ API │
      │ 3 │    │  4  │
      └───┘    └─────┘
         │
    ┌────▼─────────┐
    │ MongoDB      │
    │ Replicaset   │
    └──────────────┘
```

---

## 🔄 Deployment Strategy

### Blue-Green Deployment
1. Deploy to green environment
2. Run tests on green
3. Switch traffic to green
4. Keep blue as rollback

### Canary Deployment
1. Deploy to 5% of servers
2. Monitor metrics
3. Gradually increase to 100%
4. Rollback if issues

### Rolling Deployment
1. Take 1 server offline
2. Deploy new version
3. Bring back online
4. Repeat for next server

---

## 🔧 Maintenance & Updates

### Database Migrations (Future)
```bash
# Before MongoDB integration
npm run migrate:up

# During deployment
npm run migrate:status
```

### Dependency Updates
```bash
# Check for updates
npm outdated

# Update safely
npm update

# Major version updates
npm install package@latest

# Run tests
npm test
```

### Backup Strategy
```bash
# Database backups (future)
mongodump --uri="mongodb://..." --out=./backups/$(date +%Y%m%d)

# Code backups
git tag release-$(date +%Y%m%d)
git push --tags
```

---

## 📋 Deployment Checklist

### Before Deployment
- [ ] Code review completed
- [ ] Tests passing (future: add test suite)
- [ ] Documentation updated
- [ ] Environment variables ready
- [ ] Monitoring configured
- [ ] Rollback plan ready

### During Deployment
- [ ] Monitor error rates
- [ ] Check response times
- [ ] Verify endpoints working
- [ ] Monitor resource usage
- [ ] Check logs for issues

### After Deployment
- [ ] Smoke tests pass
- [ ] Performance baseline met
- [ ] Error rates normal
- [ ] Health checks passing
- [ ] Users report no issues

---

## 🆘 Rollback Procedure

### Quick Rollback
```bash
# If using Git deployments
git revert HEAD
git push

# If using Docker
docker stop <container-id>
docker run <previous-image:tag>
```

### Database Rollback
```bash
# Restore from backup
mongorestore --uri="mongodb://..." ./backups/20260428/
```

### DNS Rollback
```bash
# Switch back to previous server IP
# Update DNS records
# Wait for TTL propagation
```

---

## 📞 Support & Troubleshooting

### Common Deployment Issues

**Issue: Server won't start**
- Check environment variables
- Verify port not in use
- Check logs for errors
- Verify Node version

**Issue: High response times**
- Check server CPU/memory
- Monitor database queries
- Check for N+1 queries
- Consider caching

**Issue: Memory leaks**
- Check for event listener leaks
- Review database connections
- Use memory profiler
- Monitor heap size

**Issue: Connection refused**
- Check firewall rules
- Verify networking config
- Check load balancer config
- Verify DNS resolution

---

## 📚 Related Resources

- [Node.js Deployment Guide](https://nodejs.org/en/docs/guides/nodejs-web-application/)
- [Apollo Server Production Checklist](https://www.apollographql.com/docs/apollo-server/deployment/deploying/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Kubernetes Best Practices](https://kubernetes.io/docs/concepts/configuration/overview/)

---

**Deployment Guide Version:** 1.0  
**Last Updated:** April 28, 2026  
**Status:** Ready for Production

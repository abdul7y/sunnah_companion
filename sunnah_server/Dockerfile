# Production-ready Dockerfile
FROM node:20-alpine

WORKDIR /app

# Install only production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy source
COPY . .

ENV NODE_ENV=production

EXPOSE 4000

# Initialize DB schema + seed data, then start server
CMD ["sh", "-c", "npm run db:init && npm run seed && npm start"]

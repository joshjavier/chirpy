# Chirpy

A simple HTTP server built with TypeScript and Express that manages a social media feed.

## What It Does

Chirpy is a backend API for a chirp (short message) sharing platform. It provides endpoints to:

- Create, read, and delete chirps (short text posts)
- User registration and authentication
- JWT-based token refresh and revocation
- Premium user management via Polka webhooks
- Health checks and metrics tracking

This is a hands-on project from the [Learn HTTP Servers in TypeScript](https://www.boot.dev/courses/learn-http-servers-typescript) course at Boot.dev, designed to teach REST API development fundamentals.

## Why Use It

Learn how to build production-like features including:

- Authentication and authorization
- Database integration with Drizzle ORM
- Middleware patterns for logging and error handling
- Webhook integration
- Testing with Vitest

## Installation

1. **Prerequisites**: Node.js 22+ and Docker

2. **Clone and install dependencies**:

   ```bash
   npm install
   ```

3. **Start PostgreSQL with Docker Compose**:

   ```bash
   docker compose up -d
   ```

   This starts a PostgreSQL container on port 5555 with credentials `postgres:postgres`.

4. **Set up environment variables in `.env`**:

   ```env
   DB_URL=postgres://postgres:postgres@localhost:5555/chirpy?sslmode=disable
   PLATFORM=dev
   JWT_SECRET= # generate one using `openssl rand -base64 32`
   POLKA_KEY= # provided in the course
   ```

5. **Run database migrations**:

   ```bash
   npm run generate
   npm run migrate
   ```

## Running

**Development**:

```bash
npm run dev
```

**Build**:

```bash
npm run build
```

**Start production server**:

```bash
npm start
```

**Tests**:

```bash
npm test
```

The server runs on `http://localhost:8080` with health check at `/api/healthz`.

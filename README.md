# Backend API

A Node.js + TypeScript backend API for the `ustechworks` project, using Express, TypeORM, and MySQL.

## Features

- Express API server
- TypeORM ORM with entities for `User`, `Project`, and `Blog`
- Database migrations and automatic synchronization
- JWT-based authentication utilities
- File upload support via Multer
- Rate limiting and security middleware
- Cluster support for production using `CLUSTER=YES`

## Requirements

- Node.js 18+ recommended
- npm
- MySQL database

## Installation

```bash
cd backend-api
npm install
```

## Environment variables

Create a `.env` file in `backend-api/` with the following values.

```env
# Environment mode
ENV=development

# TypeORM / Database type
DB=mysql

# Development database settings
DB_DEV_HOST=localhost
DB_DEV_PORT=3306
DB_DEV_USER=root
DB_DEV_PASSWORD=your-dev-password
DB_DEV_DATABASE=your_dev_database

# Production database settings
DB_PROD_HOST=prod-host
DB_PROD_PORT=3306
DB_PROD_USER=prod-user
DB_PROD_PASSWORD=your-prod-password
DB_PROD_DATABASE=your_prod_database

# Optional cluster mode
CLUSTER=NO
```

> In development, the app uses `DB_DEV_*` values. In production, it uses `DB_PROD_*` values.

## Scripts

- `npm run ts-dev` — run the API in development mode with `ts-node-dev`
- `npm run build` — compile TypeScript to JavaScript in `dist/`
- `npm run dev` — run the compiled server with `nodemon dist/App.js`
- `npm start` — start the compiled server with `node dist/App.js`

## Running locally

```bash
npm run ts-dev
```

If you want to run the compiled output:

```bash
npm run build
npm start
```

## Cluster mode

To enable cluster mode, set `CLUSTER=YES` in `.env`.

## Database

The app initializes the database connection in `src/Database/Connection.ts` and runs migrations on startup via `src/App.ts`.

Recommended database type:

- `mysql`

### Entities

- `src/Database/Models/User.ts`
- `src/Database/Models/Project.ts`
- `src/Database/Models/Blog.ts`

### Migrations

- `src/Database/Migrations/1693205765360-Init.ts`

## Project structure

- `src/App.ts` — application entry point
- `src/Express.ts` — express setup and route wiring
- `src/Api/` — API route definitions
- `src/Database/` — TypeORM connection, models, and migrations
- `src/Services/` — business logic services
- `src/Utils/` — helpers, auth, logger, and utilities

## Notes

- The app relies on `reflect-metadata` and `dotenv`.
- `typeorm` is installed as a dependency and requires the MySQL driver `mysql`.

## Troubleshooting

If TypeScript reports a missing `typeorm` module after install:

```bash
npm install typeorm
npm install mysql
```

Then restart the TypeScript server or VS Code.

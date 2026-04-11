# Finance Data Processing and Access Control Backend

A backend system for a finance dashboard that supports authentication, role-based access control, financial record management, and dashboard summary analytics.

## Api Documentation

[Postman api documentation](https://documenter.getpostman.com/view/47069931/2sBXitCn4n)

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- SQLite
- JWT
- bcrypt
- Zod

## Features

- Email/password authentication
- JWT login
- Role-based access control
- Admin-managed users
- Financial record CRUD
- Soft delete for records
- Dashboard summary APIs
- Filtering and pagination
- Validation middleware
- Centralized error handling
- Consistent API responses

## Assumptions

- No public sign-up route
- Admin creates users
- JWT contains only `userId`
- User role is fetched from the database on each request
- User activation is controlled using `status`
- Financial records use `deletedAt` for soft delete
- Currency is assumed to be INR
- Dashboard logic excludes deleted records

## Project Structure

```text
src/
  index.ts
  app.ts
  configs/
    prisma.ts
  controllers/
    auth.controllers.ts
    dashboard.controllers.ts
    record.controllers.ts
    user.controllers.ts
  middlewares/
    auth.middleware.ts
    error.middleware.ts
    role.middleware.ts
    validation.middleware.ts
  routes/
    auth.routes.ts
    dashboard.routes.ts
    record.routes.ts
    user.routes.ts
  services/
    auth.services.ts
    dashboard.services.ts
    record.services.ts
    user.services.ts
  types/
    express.d.ts
  utils/
    ApiError.ts
    ApiResponse.ts
    catchAsync.ts
    jwt.ts
    password.ts
  validators/
    auth.validators.ts
    dashboard.validators.ts
    record.validators.ts
    user.validators.ts
prisma/
  schema.prisma
  seed.ts
```

# Setup Instructions

## 1) Install dependencies

```bash
npm install
```

## 2) Generate Prisma client

```bash
npm run prisma:generate
```

## 3) Push changes to db

```bash
npm run migrate
```

## (Optional) To generate migrations only and not to push changes to db

```bash
npm run migration:create -- --name <migration name>
```

## (Optional)To generate migrations and also push to db in one go

```bash
npx prisma migrate dev --name <migration name>
```

## 4) Seed the database

```bash
npx prisma db seed
```

## 5) Start Server

```bash
npm run dev
```

## Default Seeded Users

Admin: admin@zorvyn.com

Analyst: analyst@zorvyn.com

Viewer: viewer@zorvyn.com

## Default password:

password123

### Role Capabilities Summary

- **Viewer**
  - Can only access dashboard data (read-only)

- **Analyst**
  - Can access dashboard + view financial records
  - Cannot modify any data

- **Admin**
  - Full access to users and financial records
  - Can perform all CRUD operations

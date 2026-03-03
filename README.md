# ☕  Backend

A base **Node.js + Express + TypeScript** backend project with **Sequelize ORM** and **PostgreSQL**.

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- `sequelize-cli` installed globally:

```bash
npm install -g sequelize-cli
```

### Install dependencies

```bash
npm install
```

---

## 📦 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Start production server (compiled JS) |
| `npm run start:prod` | Start production server with `production` environment |
| `npm run prod` | Run production mode with nodemon |

---

## 🗄️ Database

### Migrations

```bash
# Generate a new migration
sequelize migration:generate --name create-users-table

# Run all pending migrations
npm run migrate:up

# Run migrations in production
npm run migrate:up-prod

# Undo the last migration
npm run migrate:undo
```

### Seeders

```bash
# Generate a new seeder
sequelize seed:generate --name demo-users

# Run all seeders
npm run seed:all

# Run all seeders in production
npm run seed:all-prod

# Undo all seeders
npm run seed:undo:all
```

---

## 🛠️ Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express
- **ORM**: Sequelize + sequelize-typescript
- **Database**: PostgreSQL
- **Auth**: JSON Web Token (JWT) + bcryptjs
- **Validation**: Joi
- **Logging**: Pino
- **Email**: Nodemailer
- **Other**: Axios, Lodash, Moment.js, CORS, dotenv
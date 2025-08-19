# Company ERP Backend (Express + TypeScript + Knex + JWT)

A role-based backend system for managing companies, users, and roles.  
Built with **Express.js, TypeScript, Knex, MySQL (Dockerized), JWT Authentication**.

---

## 🚀 Features
- JWT Authentication (`/auth/login`)
- Role-based Access Control
  - **CA** (Company Admin) can create new users in their company
  - Other roles (Store Manager, Finance Manager, CS) have limited permissions
- User isolation per company
- REST APIs with pagination
- Database migrations & seeds via **Knex**
- Unit & Integration tests using **Jest + Supertest**

---

## 🛠️ Tech Stack
- **Node.js + Express**
- **TypeScript**
- **Knex.js** (DB query builder)
- **MySQL** (Docker)
- **JWT** for auth
- **Jest + Supertest** for testing

---

## 📂 Project Structure
company-erp/
│── src/
│ ├── config/ # DB connection
│ ├── controllers/ # API controllers
│ ├── services/ # Business logic (Knex queries)
│ ├── middleware/ # Auth middleware
│ ├── routes/ # Express routes
│ ├── utils/ # JWT utils
│ └── server.ts # App entry point
│── tests/ # Jest test cases
│── migrations/ # Knex migrations
│── seeds/ # Knex seeds
│── knexfile.ts # Knex config
│── tsconfig.json
│── package.json
│── docker-compose.yml
│── .env


---

## ⚙️ Setup

### 1. Clone & Install
```bash
git clone https://github.com/salonikansal789/company-erp.git
cd company-erp
npm install

2. Start MySQL with Docker
docker compose up -d

3.Start Server
npm run dev   # with nodemon

🔑 API Endpoints
Auth

POST /auth/login → login, returns JWT

Users

GET /users/me → get current logged-in user

GET /users?page=1&limit=10 → list users in same company

POST /users (CA only) → create new user in same company

Roles

GET /roles → list all roles

🧪 Testing

Run Jest tests:

npm run test

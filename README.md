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

├── node_modules/
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── roleController.ts
│   │   └── userController.ts
│   ├── middleware/
│   │   └── auth.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── role.routes.ts
│   │   └── user.routes.ts
│   ├── services/
│   │   ├── authService.ts
│   │   ├── roleService.ts
│   │   └── userService.ts
│   ├── tests/
│   │   ├── __mocks__/
│   │   │   └── db.ts
│   │   ├── auth.controller.test.ts
│   │   ├── auth.service.test.ts
│   │   ├── role.controller.test.ts
│   │   ├── role.service.test.ts
│   │   ├── user.controller.test.ts
│   │   └── user.service.test.ts
│   ├── utils/
│   │   └── jwt.ts
│   └── server.ts
├── .env
├── .gitignore
├── docker-compose.yaml
├── jest.config.ts
├── knexfile.ts
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json




---

## ⚙️ Setup

### 1. Clone & Install
```bash
git clone https://github.com/salonikansal789/company-erp.git
cd company-erp
npm install

2. Start MySQL with Docker
docker compose up -d

3.  docker exec -it erp-mysql mysql -u erpuser -p
enter passwword:erppassword

4. select database
USE erp_db;

5.. Create role table
CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

5. Create companies table
CREATE TABLE companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

6. Create user table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT,
  role_id INT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_by INT,
  is_deleted BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (company_id) REFERENCES companies(id),
  FOREIGN KEY (role_id) REFERENCES roles(id),
  FOREIGN KEY (created_by) REFERENCES users(id)
);

7. Insert Query
INSERT INTO roles (name) VALUES
('CA'),
('Store Manager'),
('Finance Manager');

8. Insert Companies
INSERT INTO companies (name) VALUES
('TechCorp'),
('FinServe'),
('RetailHub');

9. Insert CA role user
-- TechCorp Admin
INSERT INTO users (company_id, role_id, name, email, password, created_by)
VALUES (1, 1, 'TechCorp Admin', 'admin@techcorp.com',
'$2a$10$N9qo8uLOickgx2ZMRZo5i.UlT2Yw5QH3Oe2YxR1R6z3JrXpPo7o7a', NULL);

-- FinServe Admin
INSERT INTO users (company_id, role_id, name, email, password, created_by)
VALUES (2, 1, 'FinServe Admin', 'admin@finserve.com',
'$2a$10$N9qo8uLOickgx2ZMRZo5i.UlT2Yw5QH3Oe2YxR1R6z3JrXpPo7o7a', NULL);

-- RetailHub Admin
INSERT INTO users (company_id, role_id, name, email, password, created_by)
VALUES (3, 1, 'RetailHub Admin', 'admin@retailhub.com',
'$2a$10$N9qo8uLOickgx2ZMRZo5i.UlT2Yw5QH3Oe2YxR1R6z3JrXpPo7o7a', NULL);


8.Start Server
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

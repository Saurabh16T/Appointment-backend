Schedlys
Schedlys is a backend API built with NestJS, designed for scheduling and resource management.
This project leverages Prisma ORM, PostgreSQL, and GraphQL for a modern, type-safe development workflow.

🚀 Tech Stack

NestJS – Progressive Node.js framework

Prisma ORM – Type-safe database access

PostgreSQL – Reliable relational database

GraphQL – Flexible API query language

TypeScript

Installation
npm install

▶️ Running the App
Development
npm run start:dev

Production
npm run build
npm run start:prod


Environment Variables
Create a .env file in the root:

DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/schedlys"

📁 Project Structure
schedulo/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   └── (modules coming soon)
├── test/
├── package.json
└── README.md

More structure will be added when Prisma + GraphQL modules are set up.

🧩 Database Setup (Coming Soon)

We will configure:

Prisma schema

PostgreSQL migrations

Seed scripts

Models for scheduling resources




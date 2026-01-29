**Google Calendar Event Reminder System**

📌 **Overview**
This is a project that integrates Google Calendar, Twilio, and cron jobs to automatically notify users about upcoming calendar events.

Users authenticate using Google OAuth

Calendar access is granted with read-only permissions

A background cron service checks for upcoming events every 5 minutes

Users receive automated phone call reminders for events starting soon

Sensitive tokens are handled securely using encryption at rest


The project is split into two folders:

**Frontend ** – User authentication & token storage

**Backend** – Cron job & event notification service

**Architecture**

**Frontend (Next.js + NextAuth)**
└── Google OAuth
└── Encrypt refresh token
└── Store encrypted token in DB
↓
**Backend (Node.js + Express)**
└── Cron job (node-cron)
└── Decrypt refresh token
└── Fetch calendar events
└── Trigger Twilio voice calls


**Tech Stack**
**Frontend:** Next.js (App Router), NextAuth.js (Google Provider), MongoDB (via Mongoose), TypeScript

**Backend:** Node.js, Express, node-cron, Google Calendar API, Twilio Voice API, MongoDB, TypeScript

**Security Measures Implemented**

Least privilege OAuth scope: : Uses calendar.readonly instead of full calendar access.

Refresh token encryption at rest: : Refresh tokens are encrypted before being stored in the database and decrypted only when required.

OAuth state validation is handled by NextAuth.

Cron job isolation: : Background jobs run in a dedicated backend service instead of the frontend.


**Note: Google OAuth app is in testing mode, which shows an “unverified app” warning. This is expected and acceptable for interview and internal demo purposes.**

**Environment Variables**
Frontend (frontend/.env.local)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
MONGODB_URI=
TOKEN_ENCRYPTION_KEY=

Backend (backend/.env)
PORT=4000
MONGODB_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
TWILIO_SID=
TWILIO_TOKEN=
TWILIO_PHONE_NUMBER=
TOKEN_ENCRYPTION_KEY=


**Project Setup**
**Clone the repository**
git clone <repository-url>
cd <project-folder>

**Frontend Setup**
cd frontend
npm install
npm run dev

Runs at: http://localhost:3000

**Backend Setup**
cd backend
npm install
npm run dev


Runs at: http://localhost:4000


**Cron Job Behavior** : : 

Runs every 5 minutes

Checks upcoming calendar events

Triggers a Twilio voice call if an event is found within the time window

**Twilio Trial Note**

Twilio trial accounts can only call verified phone numbers

Phone numbers must be in E.164 format (+91XXXXXXXXXX)

Trial calls include a Twilio voice disclaimer


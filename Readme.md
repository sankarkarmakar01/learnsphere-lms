# LearnSphere — Modern E-Learning Platform

LearnSphere is a premium, feature-rich E-Learning platform built with a modern React/Vite frontend and a clean MVC Express/Node.js backend. It supports role-based access control, Stripe payment checkout, real-time forum chat via Socket.io, Cloudinary media storage, strict input validations, and custom security rate limiting.

---

## 🚀 Key Features

* **Role-Based Access Control (RBAC)**: Enforced security restrictions for **Students**, **Instructors**, and **Admins**. Route guards prevent students from accessing dashboards or course creation, and restrict admin panels to admins only.
* **Premium UX/UI**: Mobile-responsive screens with custom glassmorphic cards, transition animations, and dark-theme error feedback screens.
* **Cloudinary Media Storage**: Integrated Cloudinary cloud hosting for course image uploads with automated local temporary file cleanup to save disk space.
* **Configurable Rate Limiting**: Protection against brute-force and DDoS attacks. Features strict auth route limits with exponential failed-login lockouts (checked per-IP and per-account), moderate public limits, and loose user limits.
* **Strict Input Validation**: Express validation schema constraints checking type, length, and format on all payloads before hitting database queries.
* **Secure Exception Handling**: Production error mapping that hides database internals, folder structures, or stack traces from client-side responses while logging full details server-side.
* **Real-time Forum Chat**: Instant collaborative forum channels powered by WebSockets.

---

## 📁 Project Structure

```text
my-project/
├── backend/
│   ├── config/             # Database connection, public DNS routing, and Cloudinary settings
│   ├── controllers/        # Clean MVC Resource Controllers (auth, blog, course, purchase, quiz, user)
│   ├── middlewares/        # Security, Auth verification, rate limiting, and schema validation middleware
│   ├── models/             # Mongoose schemas (user, course, blog, quiz, purchase, chat)
│   ├── routes/             # Consolidate MVC routes mapping endpoints
│   ├── uploads/            # Temporary file upload directory (ignored by git)
│   ├── index.js            # Entry server mounting middlewares and routes
│   └── seed.js             # Automated database seeding utility
└── frontend/
    ├── src/
    │   ├── components/     # Flat domain UI components (Course, Blog, Quiz, Admin, Navbar, Footer)
    │   ├── context/        # React authentication and quiz state providers
    │   ├── pages/          # App views (Auth pages, Blog list, Course details, My Courses, Forum chat)
    │   ├── App.jsx         # App router with RBAC ProtectedRoute checks
    │   └── main.jsx        # App bootstrap setting global window.BACKEND_URL
    ├── vercel.json         # Rewrites routing traffic to index.html to prevent SPA 404s
    └── vite.config.js      # Vite compilation configurations
```

---

## 🛠️ Local Installation & Setup

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or a local MongoDB database

### 1. Setup Backend
Open your terminal in the `backend` directory:
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create a `.env` file in the `backend` folder and configure the following parameters:
   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_signing_secret
   STRIPE_SECRET_KEY=your_stripe_test_secret_key
   CLIENT_URL=http://localhost:5173

   # Configurable Rate Limiting Config
   RATE_LIMIT_PUBLIC_WINDOW_MS=900000     # 15 mins
   RATE_LIMIT_PUBLIC_MAX=100              # 100 requests max
   RATE_LIMIT_AUTH_WINDOW_MS=900000       # 15 mins
   RATE_LIMIT_AUTH_MAX=15                 # 15 login/signup requests max
   RATE_LIMIT_USER_WINDOW_MS=900000       # 15 mins
   RATE_LIMIT_USER_MAX=300                # 300 requests max
   AUTH_BACKOFF_BASE_MS=1000              # 1s base lock
   AUTH_BACKOFF_MULTIPLIER=2              # double lockout delay on failed login
   AUTH_BACKOFF_MAX_MS=300000             # 5 mins max lockout

   # Cloudinary Configuration (Optional - Stored locally if skipped)
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
3. Seed the database with mock accounts, courses, blogs, and quizzes:
   ```bash
   node seed.js
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### 2. Setup Frontend
Open your terminal in the `frontend` directory:
1. Install dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
2. Create a `.env` file in the `frontend` folder:
   ```env
   VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_test_publishable_key
   VITE_API_URL=http://localhost:8000
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

---

## 🔑 Seeding & Mock Test Accounts

Running `node seed.js` clears old collections and populates the database with default mock profiles. You can test role accesses using:

| User Account | Email | Password | Allowed Access Views |
| :--- | :--- | :--- | :--- |
| **Student** | `student@gmail.com` | `student123` | Browse/purchase courses, view blogs, attempt quizzes, forum chat |
| **Instructor** | `instructor@gmail.com` | `inst123` | Instructor dashboard, create/delete courses, quizzes, and blogs |
| **Admin** | `admin@gmail.com` | `admin123` | All rights, user listing management, delete user records |

---

## ☁️ Deployment Guide

### Frontend (Vercel)
1. Commit and push your codebase changes to a GitHub repository.
2. Link the repository to your **Vercel** dashboard.
3. Choose the `frontend` subdirectory as the root directory of your Vercel project.
4. **Environment Variables**: Add your production config values:
   * `VITE_STRIPE_PUBLISHABLE_KEY` = your Stripe test publishable key.
   * `VITE_API_URL` = the URL of your deployed production backend (e.g. `https://my-backend.onrender.com`).
5. Vercel will automatically read `vercel.json` and build your SPA production bundle with correct URL redirects.

### Backend (Render or Railway - Recommended)
Because the backend requires persistent WebSocket connections (`socket.io` server processes) and temporary local file uploads, it **cannot** be hosted on stateless serverless hosting (like Vercel). You should host the backend on a stateful platform:

#### Deploying on Render:
1. Create a **Web Service** on Render and link your GitHub repository.
2. Select the `backend` subdirectory as the root directory of the project.
3. Configure settings:
   * **Runtime**: Node
   * **Build Command**: `npm install`
   * **Start Command**: `node index.js` (or `npm start`)
4. In the service dashboard **Environment** section, paste all your `.env` variables (e.g. `MONGODB_URI`, `JWT_SECRET`, `STRIPE_SECRET_KEY`, `CLIENT_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
5. Deploy. Paste the resulting live URL (e.g., `https://my-backend.onrender.com`) into your frontend Vercel environment configurations as `VITE_API_URL`.

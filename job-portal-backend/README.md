# Job Portal API 💼

A full-featured job recruitment platform backend built with **Node.js, Express, and MongoDB**. Supports role-based access (jobseeker / employer / admin), JWT authentication, file uploads (resumes, logos, profile images), advanced job search & filtering, application tracking, saved jobs, and notifications.

## ✨ Features

- 🔐 JWT Authentication with role-based authorization (jobseeker / employer / admin)
- 🏢 Company profile management for employers
- 📋 Full Job CRUD with **text search**, filtering (location, job type, skills, experience level), and pagination
- 📄 Apply to jobs with resume upload (Multer)
- 🔔 Notification system (new applicants, application status updates)
- ⭐ Saved jobs / wishlist
- 🛡️ Centralized error handling & input validation
- 🏗️ Clean architecture: Models / Controllers / Routes / Middleware separation

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| File Uploads | Multer |

## 📁 Project Structure

```
job-portal-backend/
├── config/db.js
├── models/          # User, Company, Job, Application, SavedJob, Notification
├── controllers/
├── routes/
├── middleware/       # auth, role, upload, error handling
├── utils/generateToken.js
└── server.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

### Installation

```bash
git clone <repo-url>
cd job-portal-backend
npm install
cp .env.example .env   # then fill in your values
npm run dev
```

### Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing JWTs |
| `JWT_EXPIRES_IN` | Token expiry (e.g. `7d`) |

## 📚 API Reference

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register (jobseeker/employer) |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/auth/me` | Private | Get current user |

### Users
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/users/:id` | Public | Get user profile |
| PUT | `/api/users/:id` | Private (owner) | Update profile / image |

### Companies
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/companies` | Employer | Create company profile |
| GET | `/api/companies` | Public | List all companies |
| GET | `/api/companies/:id` | Public | Get company details |
| PUT | `/api/companies/:id` | Employer (owner) | Update company |

### Jobs
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/jobs` | Employer | Create a job posting |
| GET | `/api/jobs` | Public | List jobs — supports `search`, `location`, `jobType`, `skills`, `experienceLevel`, `page`, `limit` |
| GET | `/api/jobs/:id` | Public | Get job details |
| PUT | `/api/jobs/:id` | Employer (owner) | Update job |
| DELETE | `/api/jobs/:id` | Employer (owner) | Delete job |

### Applications
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/jobs/:id/apply` | Jobseeker | Apply with resume (multipart/form-data) |
| GET | `/api/jobs/:id/applications` | Employer (owner) | View applicants for a job |
| GET | `/api/applications/my` | Jobseeker | View my applications |
| PUT | `/api/applications/:id/status` | Employer (owner) | Update application status |

### Saved Jobs
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/saved-jobs/:jobId` | Jobseeker | Save a job |
| DELETE | `/api/saved-jobs/:jobId` | Jobseeker | Unsave a job |
| GET | `/api/saved-jobs/my` | Jobseeker | List saved jobs |

### Notifications
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/notifications/my` | Private | List my notifications |
| PUT | `/api/notifications/:id/read` | Private | Mark notification as read |

## 🔑 Authentication

Send the JWT in the `Authorization` header for protected routes:

```
Authorization: Bearer <token>
```

## 🧪 Example Request

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Sara Ahmed","email":"sara@example.com","password":"123456","role":"jobseeker"}'
```

**Search jobs:**
```bash
curl "http://localhost:5000/api/jobs?search=backend&location=cairo&jobType=full-time"
```

## 🗺️ Roadmap

- [ ] Rate limiting & request validation with Joi/Zod
- [ ] Cloudinary integration for image/file storage
- [ ] Company reviews & ratings
- [ ] Real-time notifications (Socket.io)
- [ ] Admin dashboard endpoints

## 📄 License

MIT

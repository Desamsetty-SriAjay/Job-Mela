# Job Mela 🎯  
A full-stack job portal where users can apply for jobs, manage job postings, and analyze resumes using AI.

## 🔗 Live Demo  
**Frontend:** https://jobmelaclient.netlify.app

---

## 🚀 Features

### 👤 User Management & Authentication
- Secure **JWT-based authentication** for user registration and login.
- Token-based session handling for secure access control.

### 💼 Job Portal Functionality
- Users can **browse, apply, and view applied jobs**.
- Users can **post, edit, and delete their own job listings**.
- **Advanced job search & filtering** by:
  - Job Role
  - Location
  - Job Type
  - and more...

### 🤖 AI-Powered Resume Analyzer
- Users can upload resumes (PDF).
- System extracts text and sends it to **OpenAI API**.
- Provides **error detection, skill insights, and improvement suggestions**.

### ☁️ Cloud & Deployment
- Database hosted on **Aiven Cloud MySQL**.
- Backend containerized using **Docker** and deployed on **Render**.
- Frontend deployed on **Netlify** for global accessibility and fast loading.

---

## 🧱 Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React.js, TailwindCSS |
| Backend | Spring Boot, Java |
| Database | MySQL (Aiven Cloud) |
| API Integration | OpenAI API |
| Authentication | JWT (JSON Web Token) |
| Deployment | Netlify (Frontend), Render + Docker (Backend) |


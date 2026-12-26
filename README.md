
# 🎓 Course Registration System - Frontend

A modern, interactive, and responsive Course Registration System developed using React.js and integrated with a Spring Boot REST API. The application allows students to explore available courses, register for courses, and view enrollment details.

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## ✨ Features

- Modern and interactive dashboard
- Dynamic course listings
- Real-time course search
- Interactive course registration form
- Student enrollment management view
- Searchable enrolled students table
- Form validation
- Success and error notifications
- Loading animations
- Responsive design for mobile and desktop
- Spring Boot REST API integration

## 📂 Project Structure

    course-registration-frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   └── courseApi.js
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── RegisterModal.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Courses.jsx
    │   │   └── Students.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── vercel.json
    └── README.md

## 🏗️ System Architecture

    React.js Frontend
           ↓
       REST API
           ↓
    Spring Boot Backend
           ↓
     MySQL Database

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /courses | Retrieve available courses |
| GET | /courses/enrolled | Retrieve enrolled students |
| POST | /course/register | Register a student |

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_FRONTEND_GITHUB_URL
```

### 2. Navigate to the project directory

```bash
cd course-registration-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
VITE_API_URL=http://localhost:8080
```

### 5. Start the application

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## 📸 Application Screenshots

- Home Dashboard
- Available Courses
- Course Registration
- Enrolled Students

## 🌐 Deployment

| Component | Platform |
|-----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | Aiven MySQL |
| Version Control | GitHub |

## 🔮 Future Enhancements

- Student login and registration
- JWT authentication
- Admin dashboard
- Course filtering and categorization
- Dark mode
- Email confirmation
- Course completion tracking

## 🔒 Security

This application is a portfolio demonstration project. Authentication and authorization should be implemented before exposing real student information publicly.

## 👨‍💻 Author

**Madhan M**

Aspiring Full Stack Developer

- GitHub: [GitHub Profile]([YOUR_GITHUB_URL](https://github.com/MADHANNVP))
- LinkedIn: [LinkedIn Profile]([YOUR_LINKEDIN_URL](https://www.linkedin.com/in/madhan2006/))

---

⭐ If you like this project, consider giving it a star!

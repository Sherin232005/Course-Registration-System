# 📚 Course Registration System

A full-stack **Course Registration System** developed using **Spring Boot, MySQL, HTML, CSS, JavaScript, and Bootstrap**. The application provides separate dashboards for **Administrators** and **Students**, enabling efficient course management and registration.

---

## 🚀 Project Overview

The Course Registration System is designed to simplify the process of managing and enrolling in academic courses.

### 👨‍💼 Admin Module

- Secure Admin Login
- Add New Courses
- Update Existing Courses
- Delete Courses
- View All Available Courses
- View Student Course Registrations

### 👨‍🎓 Student Module

- Student Registration
- Student Login
- View Available Courses
- Register for Courses
- Prevent Duplicate Course Registration
- View Registered Courses
- Unregister from Courses
- Student Dashboard showing:
  - Total Available Courses
  - Total Registered Courses

---

# 🛠️ Tech Stack

### Backend

- Java
- Spring Boot
- Spring Data JPA
- REST API
- Maven

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 5

### Database

- MySQL

### Tools

- IntelliJ IDEA
- VS Code
- MySQL Workbench
- Git
- GitHub
- Postman

---

# 📂 Project Structure

```
Course-Registration-System
│
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com.course.register
│   │   │       ├── controller
│   │   │       ├── entity
│   │   │       ├── repository
│   │   │       ├── service
│   │   │       └── CourseRegistrationApplication.java
│   │   │
│   │   └── resources
│   │       └── application.properties
│
├── frontend
│   ├── html
│   ├── css
│   └── js
│
├── pom.xml
└── README.md
```

---

# 🗄️ Database Tables

### Users

| Column   | Description        |
| -------- | ------------------ |
| id       | Primary Key        |
| name     | Student/Admin Name |
| email    | Unique Email       |
| password | Login Password     |
| role     | ADMIN / STUDENT    |

---

### Courses

| Column     | Description        |
| ---------- | ------------------ |
| id         | Primary Key        |
| courseName | Course Name        |
| courseCode | Unique Course Code |
| department | Department         |
| credits    | Course Credits     |

---

### Registrations

| Column           | Description       |
| ---------------- | ----------------- |
| id               | Primary Key       |
| student_id       | Student Reference |
| course_id        | Course Reference  |
| semester         | Semester Number   |
| registrationDate | Registration Date |

---

# ⚙️ REST API Endpoints

## User APIs

| Method | Endpoint              | Description      |
| ------ | --------------------- | ---------------- |
| POST   | `/api/users/register` | Register Student |
| POST   | `/api/users/login`    | Login User       |
| GET    | `/api/users`          | View All Users   |

---

## Course APIs

| Method | Endpoint            | Description     |
| ------ | ------------------- | --------------- |
| GET    | `/api/courses`      | Get All Courses |
| POST   | `/api/courses`      | Add Course      |
| PUT    | `/api/courses/{id}` | Update Course   |
| DELETE | `/api/courses/{id}` | Delete Course   |

---

## Registration APIs

| Method | Endpoint                                 | Description                |
| ------ | ---------------------------------------- | -------------------------- |
| POST   | `/api/registrations`                     | Register Course            |
| GET    | `/api/registrations`                     | View All Registrations     |
| GET    | `/api/registrations/student/{studentId}` | Student Registered Courses |
| DELETE | `/api/registrations/{id}`                | Unregister Course          |

---

# 💡 Key Features

- Responsive User Interface
- Role-Based Login (Admin & Student)
- CRUD Operations for Courses
- Course Registration System
- Student Dashboard
- Admin Dashboard
- Duplicate Registration Prevention
- Course Unregistration
- RESTful API Architecture
- MySQL Database Integration

---
## 👩‍💻 Author

**Sherinsweety**

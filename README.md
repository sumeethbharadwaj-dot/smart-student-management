# Smart Student Management System

A full-stack Student Management System built using Java, Spring Boot, Spring Data JPA, MySQL-compatible TiDB, and HTML, CSS, and JavaScript.

The application allows users to manage student records through a web-based dashboard and REST APIs. It includes CRUD operations, search and department filtering, input validation, and centralized exception handling.

## Live Application

- **Live Dashboard:** https://smart-student-management-bxbs.onrender.com
- **Live REST API:** https://smart-student-management-bxbs.onrender.com/api/students
- **GitHub Repository:** https://github.com/sumeethbharadwaj-dot/smart-student-management

The application is deployed on Render and connected to a TiDB Cloud database.

## Application Screenshot

![Smart Student Management Dashboard](screenshots/dashboard.png.png)

## Features

### Student Management
- Add new student records.
- View all registered students.
- Retrieve a student by ID.
- Update student information.
- Delete student records.
- Search students by name.
- Filter students by department.

### Dashboard
- View total registered students.
- View year-wise student counts.
- Display student records in a table.
- Add, edit, and delete students through the web interface.
- Refresh and retrieve records from the cloud database.

### Backend
- RESTful API development.
- Input validation.
- Prevent duplicate email addresses.
- Centralized exception handling.
- Database integration using Spring Data JPA and Hibernate.

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 21 | Programming language |
| Spring Boot | Backend framework |
| Spring Web | REST API development |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| MySQL 8 | Local database |
| TiDB Cloud | Cloud database |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Maven | Build and dependency management |
| Postman | API testing |
| Docker | Application containerization |
| Render | Application deployment |
| Git & GitHub | Version control |

## Project Structure

```text
smart-student-management/
├── src/
│   ├── main/
│   │   ├── java/com/student/smartstudentmanagement/
│   │   │   ├── controller/
│   │   │   ├── entity/
│   │   │   ├── exception/
│   │   │   ├── repository/
│   │   │   ├── service/
│   │   │   └── SmartStudentManagementApplication.java
│   │   └── resources/
│   │       ├── application-example.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── style.css
│   │           └── script.js
│   └── test/
├── screenshots/
│   └── dashboard.png.png
├── .dockerignore
├── .gitignore
├── Dockerfile
├── pom.xml
└── README.md
```

## Database Configuration

### Local MySQL Setup

1. Install Java 21 and MySQL 8.
2. Create the database:

```sql
CREATE DATABASE smart_student_db;
```

3. Create your local configuration file:

```powershell
Copy-Item src/main/resources/application-example.properties src/main/resources/application.properties
```

4. Configure your local MySQL connection in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/smart_student_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.open-in-view=false
```

Use your own database credentials. Never commit real credentials to GitHub.

### Cloud Database

The deployed application uses TiDB Cloud, which is compatible with MySQL.

Database connection settings are supplied through environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

These are configured in the Render service settings and are not stored in the public repository.

## How to Run Locally

### Prerequisites

- Java 21
- MySQL 8
- Git

### Clone the Repository

```bash
git clone https://github.com/sumeethbharadwaj-dot/smart-student-management.git
```

### Navigate to the Project

```bash
cd smart-student-management
```

### Build the Application

Windows PowerShell:

```powershell
.\mvnw.cmd clean verify
```

### Run the Application

```powershell
.\mvnw.cmd spring-boot:run
```

Open the application:

http://localhost:8080

## REST API Endpoints

Local API base URL:

`http://localhost:8080/api/students`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Add a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |
| GET | `/api/students/search?name=Rahul` | Search by name |
| GET | `/api/students/department/{department}` | Filter by department |

## Sample JSON Request

```json
{
  "fullName": "Rahul Kumar",
  "email": "rahul.test@example.com",
  "phoneNumber": "9876543210",
  "department": "Computer Science",
  "yearOfStudy": 3
}
```

## Validation and Error Handling

- Student name is required.
- Email must have a valid format.
- Email addresses must be unique.
- Department is required.
- Year of study must be between 1 and 4.
- Centralized exception handling provides meaningful API error responses.

## Deployment

The application is deployed using:

- **Render:** Hosts the Spring Boot application.
- **Docker:** Packages the application.
- **TiDB Cloud:** Provides the cloud database.
- **GitHub:** Stores the source code and deployment configuration.

## Future Enhancements

- Student attendance management.
- Pagination and sorting.
- Student performance reports.
- Improved dashboard analytics.
- Read-only public demonstration mode.

## Author

**Sumeeth Bharadwaj**

- GitHub: https://github.com/sumeethbharadwaj-dot

---

*Built as a practical full-stack development project to strengthen Java, Spring Boot, REST API, database management, and deployment skills.*
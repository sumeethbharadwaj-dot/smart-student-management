# Smart Student Management System

A Java-based Student Management System built using Spring Boot, Spring Data JPA, and MySQL. This project provides REST APIs to manage student records with CRUD operations, search functionality, input validation, and centralized exception handling.

## Features

- Add new student records
- Retrieve all students
- Retrieve a student by ID
- Update student information
- Delete student records
- Search students by name
- Filter students by department
- Validate student input
- Prevent duplicate email addresses
- Centralized exception handling
- Store student information in MySQL

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 21 | Programming language |
| Spring Boot | Backend framework |
| Spring Web | REST API development |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| MySQL 8 | Database |
| Maven | Build and dependency management |
| Postman | API testing |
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
│   │       ├── static/
│   │       └── templates/
│   └── test/
├── pom.xml
└── README.md
```

## Database Configuration

1. Install MySQL Server.
2. Create the database:

```sql
CREATE DATABASE smart_student_db;
```

3. Create your local configuration file by copying the example file.

On Windows PowerShell:

```powershell
Copy-Item src/main/resources/application-example.properties src/main/resources/application.properties
```

4. Open `application.properties` and enter your own MySQL username and password.

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/smart_student_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

**Security:** The actual `application.properties` file is excluded from Git using `.gitignore`. Never upload your real database credentials to GitHub.

## How to Run the Project

### Prerequisites

- Java 21
- MySQL 8
- Git

### Clone the repository

```bash
git clone https://github.com/sumeethbharadwaj-dot/smart-student-management.git
```

### Navigate to the project

```bash
cd smart-student-management
```

### Build the application

Windows PowerShell:

```powershell
.\mvnw.cmd clean verify
```

### Run the application

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs at:

`http://localhost:8080`

## REST API Endpoints

Base URL: `http://localhost:8080/api/students`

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

## Future Enhancements

- Student attendance management
- Admin dashboard
- User authentication and authorization
- Frontend integration
- Pagination and sorting
- Student performance reports

## Author

**Sumeeth Bharadwaj**

GitHub: [sumeethbharadwaj-dot](https://github.com/sumeethbharadwaj-dot)

---

*This project is being developed as a practical learning project to strengthen Java, Spring Boot, REST API, and database development skills.*
# Potato - Student CRUD REST API

A simple Spring Boot 4 (Java 17) backend demonstrating a layered architecture with full **CRUD** operations backed by an embedded **H2** database (no external database required).

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Spring Boot 4.2.1 |
| Web | Spring Web MVC (REST) |
| Persistence | Spring Data JPA / Hibernate 7 |
| Database | H2 (in-memory) |
| Build | Maven (via wrapper `mvnw`) |
| Language | Java 17 |

## Project structure

```
src/main/java/com/tomato/
  controller/   StudentController.java   # REST endpoints
  service/      StudentService.java      # Business logic
  repository/   StudentRepository.java   # Spring Data JPA repository
  entity/       Students.java            # JPA entity -> "students" table
  potato/       PotatoApplication.java   # Spring Boot entry point
```

All layers live under the base package `com.tomato`, which `PotatoApplication` scans
(`scanBasePackages = "com.tomato"`), plus `@EntityScan` and `@EnableJpaRepositories`.

## Prerequisites

- **Java 17** installed and on `PATH`

No database setup is needed - H2 runs embedded in the application process.

## Database configuration

Configured in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:h2:mem:potatodb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

The `students` table is created/updated automatically by Hibernate (`ddl-auto=update`).
Because the database is in-memory, data is reset every time the application restarts.


## How to run

### 1. Run the application

From the project root:

```powershell
.\mvnw.cmd spring-boot:run
```

The app starts on **http://localhost:8080**.

### 2. (Optional) Build a jar and run it

```powershell
.\mvnw.cmd clean package
java -jar target\potato-0.0.1-SNAPSHOT.jar
```

### 3. Run the tests

```powershell
.\mvnw.cmd test
```

## API base URL

```
http://localhost:8080/api/students
```

The resource is a **Student** with these JSON fields:

| Field | Type | Notes |
|---|---|---|
| `id` | number | Auto-generated on create; ignore on POST/PUT |
| `name` | string | Student name |
| `email` | string | Student email |
| `course` | string | Course / program |

## Endpoints

| # | Operation | Method | URL | Body | Success | Not found |
|---|---|---|---|---|---|---|
| 1 | Create | `POST` | `/api/students` | Student JSON | `201 Created` + saved student (with `id`) | - |
| 2 | Read all | `GET` | `/api/students` | - | `200 OK` + JSON array | - |
| 3 | Read one | `GET` | `/api/students/{id}` | - | `200 OK` + student | `404 Not Found` |
| 4 | Update | `PUT` | `/api/students/{id}` | Student JSON (full) | `200 OK` + updated student | `404 Not Found` |
| 5 | Delete | `DELETE` | `/api/students/{id}` | - | `204 No Content` | `404 Not Found` |

## Try it out (PowerShell examples)

```powershell
$base = "http://localhost:8080/api/students"

# CREATE
Invoke-RestMethod -Uri $base -Method POST -ContentType "application/json" `
  -Body '{"name":"Alice","email":"alice@example.com","course":"CS"}'

# READ ALL
Invoke-RestMethod -Uri $base -Method GET

# READ ONE (replace 1 with the id returned by CREATE)
Invoke-RestMethod -Uri "$base/1" -Method GET

# UPDATE
Invoke-RestMethod -Uri "$base/1" -Method PUT -ContentType "application/json" `
  -Body '{"name":"Alice","email":"alice@new.com","course":"Data Science"}'

# DELETE
Invoke-RestMethod -Uri "$base/1" -Method DELETE
```

## Notes

- The app runs on port `8080` by default; change it with `server.port` in
  `application.properties` if needed.
- `spring.jpa.show-sql=true` prints the SQL statements Hibernate executes to the console.
- Errors for missing records are returned as standard HTTP `404` responses.


# Teacher Assistant - Spring Boot Microservices

A Spring Boot microservices application for managing teachers, students, and evaluations with JWT authentication and MongoDB.

## Architecture

The application consists of 5 microservices:

1. **Auth Service** (Port 8081) - Teacher registration and authentication with JWT
2. **Student Service** (Port 8082) - Student CRUD operations
3. **File Service** (Port 8083) - File upload and storage
4. **Question Service** (Port 8084) - Question management
5. **Evaluation Service** (Port 8085) - Evaluation with foreign API integration

## Prerequisites

- Java 21
- Maven 3.6+
- MongoDB (running on localhost:27017)
- Spring Boot 4.0.1

## Setup

1. **Start MongoDB**
   ```bash
   mongod
   ```

2. **Build all services**
   ```bash
   cd auth-Service && mvn clean install
   cd ../student-service && mvn clean install
   cd ../file-service && mvn clean install
   cd ../question-service && mvn clean install
   cd ../evaluation-service && mvn clean install
   ```

3. **Run services** (in separate terminals)
   ```bash
   # Terminal 1
   cd auth-Service && mvn spring-boot:run
   
   # Terminal 2
   cd student-service && mvn spring-boot:run
   
   # Terminal 3
   cd file-service && mvn spring-boot:run
   
   # Terminal 4
   cd question-service && mvn spring-boot:run
   
   # Terminal 5
   cd evaluation-service && mvn spring-boot:run
   ```

## API Endpoints

### Auth Service (Port 8081)

#### Register Teacher
```
POST http://localhost:8081/api/auth/register
Content-Type: application/json

{
  "email": "teacher@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login
```
POST http://localhost:8081/api/auth/login
Content-Type: application/json

{
  "email": "teacher@example.com",
  "password": "password123"
}
```

Response includes a `token` that should be used in subsequent requests.

### Student Service (Port 8082)

All endpoints require `X-Teacher-Id` header (extracted from JWT token).

#### Create Student
```
POST http://localhost:8082/api/students
X-Teacher-Id: <teacher-id>
Content-Type: application/json

{
  "className": "Grade 5A",
  "surname": "Smith",
  "firstName": "Alice",
  "studentCode": "STU001",
  "phone": "1234567890",
  "studentNumber": "2024001",
  "sex": "Female",
  "parentsPhoneNumber": "0987654321"
}
```

#### Get All Students
```
GET http://localhost:8082/api/students
X-Teacher-Id: <teacher-id>
```

#### Get Student by ID
```
GET http://localhost:8082/api/students/{id}
X-Teacher-Id: <teacher-id>
```

#### Update Student
```
PUT http://localhost:8082/api/students/{id}
X-Teacher-Id: <teacher-id>
Content-Type: application/json

{
  "className": "Grade 5B",
  "surname": "Smith",
  "firstName": "Alice",
  "studentCode": "STU001",
  "phone": "1234567890",
  "studentNumber": "2024001",
  "sex": "Female",
  "parentsPhoneNumber": "0987654321"
}
```

#### Delete Student
```
DELETE http://localhost:8082/api/students/{id}
X-Teacher-Id: <teacher-id>
```

### File Service (Port 8083)

#### Upload File
```
POST http://localhost:8083/api/files/upload
X-Teacher-Id: <teacher-id>
Content-Type: multipart/form-data

file: <image-file>
```

#### Get File
```
GET http://localhost:8083/api/files/{fileName}
```

### Question Service (Port 8084)

#### Create Question
```
POST http://localhost:8084/api/questions
X-Teacher-Id: <teacher-id>
Content-Type: application/x-www-form-urlencoded

questionText=What is 2+2?
questionImageUrl=http://localhost:8083/api/files/question.jpg
```

#### Get All Questions
```
GET http://localhost:8084/api/questions
X-Teacher-Id: <teacher-id>
```

### Evaluation Service (Port 8085)

#### Submit Evaluation
```
POST http://localhost:8085/api/evaluation
X-Teacher-Id: <teacher-id>
Content-Type: application/json

{
  "questionText": "Solve the equation",
  "questionImageUrl": "http://localhost:8083/api/files/question.jpg",
  "notebookImageUrl": "http://localhost:8083/api/files/notebooks.jpg",
  "notebookMappings": [
    {
      "index": 1,
      "studentId": "student-id-1",
      "studentCode": "STU001",
      "studentName": "Alice Smith"
    },
    {
      "index": 2,
      "studentId": "student-id-2",
      "studentCode": "STU002",
      "studentName": "Bob Johnson"
    },
    {
      "index": 3,
      "studentId": "student-id-3",
      "studentCode": "STU003",
      "studentName": "Charlie Brown"
    },
    {
      "index": 4,
      "studentId": "student-id-4",
      "studentCode": "STU004",
      "studentName": "Diana Prince"
    }
  ]
}
```

**Important**: The `notebookImageUrl` should contain an image with 4 notebook sections. Each `index` (1-4) maps to a specific notebook position in the image. The service will send this information to the foreign API.

#### Get All Evaluations
```
GET http://localhost:8085/api/evaluation
X-Teacher-Id: <teacher-id>
```

#### Get Evaluation by ID
```
GET http://localhost:8085/api/evaluation/{id}
X-Teacher-Id: <teacher-id>
```

## Evaluation Flow

1. Teacher uploads question (text or image) via File Service
2. Teacher uploads notebook image (containing 4 notebooks) via File Service
3. Teacher selects which student corresponds to each notebook index (1-4)
4. Teacher submits evaluation via Evaluation Service
5. Evaluation Service sends data to foreign API with notebook mappings
6. Foreign API response is stored and displayed

## Configuration

Update `application.properties` in each service:

- **MongoDB URI**: `spring.data.mongodb.uri`
- **JWT Secret**: `jwt.secret` (in auth-service)
- **Foreign API URL**: `foreign.api.url` (in evaluation-service)

## Notes

- All services use MongoDB for data persistence
- JWT tokens are used for authentication (30-day expiration)
- File uploads are stored in the `uploads/` directory
- Foreign API integration is asynchronous - responses are updated when received
- Each teacher can only access their own students and evaluations


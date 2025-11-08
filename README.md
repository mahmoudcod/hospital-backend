# Hospital Management System API

A RESTful API for managing hospital patient records built with Node.js, Express, and MySQL.

## Features

- Patient registration and management
- Emergency and non-emergency patient handling
- Patient search functionality
- MySQL database integration
- RESTful API endpoints

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

1. Clone the repository and navigate to the hospital-backend directory:

   ```bash
   cd hospital-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Database Setup

1. Make sure MySQL server is running on your system.

2. Create the database and tables by running the schema file:

   ```bash
   mysql -u root -p < schema.sql
   ```

   Or you can run the SQL commands manually in your MySQL client.

3. Update the `.env` file with your database credentials if different from the defaults.

## Environment Variables

The application uses the following environment variables (configured in `.env`):

- `DB_HOST`: Database host (default: localhost)
- `DB_USER`: Database username (default: root)
- `DB_PASSWORD`: Database password
- `DB_NAME`: Database name (default: hospital_db)
- `PORT`: Server port (default: 3000)

## Running the Application

Start the server:

```bash
node server.js
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## API Documentation

### Base URL

```
http://localhost:3000/api
```

### Patient Endpoints

#### 1. Create a New Patient

- **URL**: `/patients`
- **Method**: `POST`
- **Content-Type**: `application/json`

**Request Body:**

```json
{
  "national_id": "12345678901234",
  "passport": "A12345678",
  "name": "John Doe",
  "age": 35,
  "phone_number": "+201234567890",
  "department": "Cardiology",
  "status": "active",
  "is_emergency": false,
  "referred_from": "Family Doctor",
  "referring_doctor": "Dr. Smith"
}
```

**Notes:**

- Either `national_id` or `passport` is required for non-emergency patients
- `is_emergency` defaults to `false` if not provided

**Response (201 Created):**

```json
{
  "id": 1,
  "national_id": "12345678901234",
  "passport": "A12345678",
  "name": "John Doe",
  "age": 35,
  "phone_number": "+201234567890",
  "department": "Cardiology",
  "status": "active",
  "is_emergency": false,
  "referred_from": "Family Doctor",
  "referring_doctor": "Dr. Smith"
}
```

#### 2. Get All Patients

- **URL**: `/patients`
- **Method**: `GET`

**Response (200 OK):**

```json
[
  {
    "id": 1,
    "national_id": "12345678901234",
    "passport": null,
    "name": "John Doe",
    "age": 35,
    "phone_number": "+201234567890",
    "department": "Cardiology",
    "status": "active",
    "is_emergency": false,
    "referred_from": "Family Doctor",
    "referring_doctor": "Dr. Smith"
  }
]
```

#### 3. Get Patient by ID

- **URL**: `/patients/:id`
- **Method**: `GET`

**Response (200 OK):**

```json
{
  "id": 1,
  "national_id": "12345678901234",
  "passport": null,
  "name": "John Doe",
  "age": 35,
  "phone_number": "+201234567890",
  "department": "Cardiology",
  "status": "active",
  "is_emergency": false,
  "referred_from": "Family Doctor",
  "referring_doctor": "Dr. Smith"
}
```

**Response (404 Not Found):**

```json
{
  "message": "Patient not found"
}
```

#### 4. Update a Patient

- **URL**: `/patients/:id`
- **Method**: `PUT`
- **Content-Type**: `application/json`

**Request Body:** (same as create, all fields optional for partial updates)

```json
{
  "name": "John Doe Updated",
  "department": "Neurology",
  "status": "discharged"
}
```

**Response (200 OK):** Updated patient object

#### 5. Delete a Patient

- **URL**: `/patients/:id`
- **Method**: `DELETE`

**Response (204 No Content):** Success, no response body

**Response (404 Not Found):**

```json
{
  "message": "Patient not found"
}
```

#### 6. Search Patients

- **URL**: `/patients/search/:query`
- **Method**: `GET`

**Description:** Searches across name, department, national_id, passport, phone_number, referred_from, and referring_doctor fields.

**Example:** `/patients/search/Cardiology`

**Response (200 OK):** Array of matching patients

## Database Schema

### Patients Table

| Field            | Type         | Constraints                 | Description                               |
| ---------------- | ------------ | --------------------------- | ----------------------------------------- |
| id               | INT          | AUTO_INCREMENT, PRIMARY KEY | Unique patient identifier                 |
| national_id      | VARCHAR(14)  | UNIQUE                      | Egyptian national ID                      |
| passport         | VARCHAR(255) | UNIQUE                      | Passport number for foreigners            |
| name             | VARCHAR(255) | NOT NULL                    | Patient full name                         |
| age              | INT          | -                           | Patient age                               |
| phone_number     | VARCHAR(255) | -                           | Contact phone number                      |
| department       | VARCHAR(255) | -                           | Hospital department                       |
| status           | VARCHAR(255) | -                           | Patient status (active, discharged, etc.) |
| is_emergency     | BOOLEAN      | DEFAULT FALSE               | Emergency patient flag                    |
| referred_from    | VARCHAR(255) | -                           | Referral source                           |
| referring_doctor | VARCHAR(255) | -                           | Referring physician                       |

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `200`: Success
- `201`: Created
- `204`: No Content (for DELETE operations)
- `404`: Not Found
- `500`: Internal Server Error

Error responses include a JSON object with `message` and optional `error` fields.

## Testing with Postman

Import the following example requests into Postman:

1. **Create Patient**: POST `http://localhost:3000/api/patients`

   - Body: JSON with patient data

2. **Get All Patients**: GET `http://localhost:3000/api/patients`

3. **Get Patient**: GET `http://localhost:3000/api/patients/1`

4. **Update Patient**: PUT `http://localhost:3000/api/patients/1`

   - Body: JSON with updated fields

5. **Delete Patient**: DELETE `http://localhost:3000/api/patients/1`

6. **Search Patients**: GET `http://localhost:3000/api/patients/search/Cardiology`

## Project Structure

```
hospital-backend/
├── config/
│   └── db.js              # Database configuration
├── models/
│   └── patient.js         # Patient model
├── routes/
│   └── patient.js         # Patient routes
├── .env                   # Environment variables
├── package.json           # Dependencies and scripts
├── schema.sql             # Database schema
├── server.js              # Main application file
└── README.md              # This documentation
```

## Dependencies

- **express**: Web framework for Node.js
- **mysql2**: MySQL client for Node.js
- **dotenv**: Environment variable management

## License

ISC

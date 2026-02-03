# User API Documentation

## `/users/register` Endpoint

### Description

Registers a new user in the system. Validates the input data, creates a new user record in the database, hashes the password, and returns the user details along with an authentication token.

### HTTP Method

`POST`

### Request Body

The endpoint expects a JSON object with the following structure:

```json
{
  "fullname": {
    "firstname": "John", // Required, min 3 characters
    "lastname": "Doe" // Required, min 3 characters
  },
  "email": "john.doe@example.com", // Required, must be a valid email
  "password": "password123" // Required, min 6 characters
}
```

### Responses

#### Success Response

**Status Code:** `201 Created`

Returns the created user object and an authentication token.

```json
{
  "user": {
    "fullname": {
      "firstname": "test",
      "lastname": "test"
    },
    "email": "test@test.com",
    "password": "$2b$10$m6NU6jaVuu9/Q.ONnl.FZ.zoRUguirWESPdAvjFC5GQCKzAJ71fpa",
    "_id": "679f0a004e4d8313a33dbe9c",
    "__v": 0
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ_idCI6IjY5N2YwYTAwNGU0ZDgzMTNhMzNkYmU5YyIsImlhdCI6MTczODQ4NDMwN30.7..."
}
```

#### Error Responses

**Status Code:** `400 Bad Request`

Returned if validation fails (e.g., invalid email, password too short, missing fields).

```json
{
  "errors": [
    {
      "msg": "Invalid email address",
      "param": "email",
      "location": "body"
    },
    ...
  ]
}
```

**Status Code:** `500 Internal Server Error`

Returned if there is a server-side error (e.g., database connection failure, duplicate email key error).

---

## `/users/login` Endpoint

### Description

Authenticates a user using their email and password. Returns a JWT token upon successful authentication.

### HTTP Method

`POST`

### Request Body

The endpoint expects a JSON object with the following structure:

```json
{
  "email": "john.doe@example.com", // Required, must be a valid email
  "password": "password123" // Required, min 6 characters
}
```

### Responses

#### Success Response

**Status Code:** `200 OK`

Returns the user object and an authentication token.

```json
{
  "user": {
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com",
    "_id": "64bf...",
    ...
  },
  "token": "eyJhbg..."
}
```

#### Error Responses

**Status Code:** `400 Bad Request`

Returned if validation fails (e.g., invalid email or password format).

```json
{
  "errors": [
    {
      "msg": "Invalid Email",
      "param": "email",
      "location": "body"
    }
  ]
}
```

**Status Code:** `401 Unauthorized`

Returned if the credentials (email or password) are incorrect.

```json
{
  "errors": [
    {
      "msg": "Invalid credentials"
    }
  ]
}
```

---

## `/users/profile` Endpoint

### Description

Retrieves the profile information of the authenticated user.

### HTTP Method

`GET`

### Headers

- `Authorization`: `Bearer <token>` (Required)

### Responses

**Status Code:** `200 OK`

```json
{
  "_id": "679f0abb...",
  "fullname": {
    "firstname": "test_firstname",
    "lastname": "test_lastname"
  },
  "email": "test@example.com"
}
```

---

## `/users/logout` Endpoint

### Description

Logs out the user by blacklisting their current token (both cookie and header).

### HTTP Method

`GET`

### Headers

- `Authorization`: `Bearer <token>` (Required)

### Responses

**Status Code:** `200 OK`

```json
{
  "msg": "User logged out successfully"
}
```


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

---

## `/captains/register` Endpoint

### Description
Registers a new captain. Checks if the captain already exists by email.

### HTTP Method
`POST`

### Request Body
The endpoint expects a JSON object with the following structure:

```json
{
    "fullname": {
        "firstname": "Captain",
        "lastname": "Roggers"
    },
    "email": "captain@example.com",
    "password": "password123",
    "vehicle": {
        "color": "Red",
        "plate": "MH-12-AB-1234",
        "capacity": 3,
        "vehicleType": "car" // car, motorcycle, auto
    }
}
```

### Responses
**Status Code:** `201 Created`
```json
{
    "captain": {
        "fullname": {
            "firstname": "Captain",
            "lastname": "Roggers"
        },
        "email": "captain@example.com",
        "vehicle": {
             "color": "Red",
             "plate": "MH-12-AB-1234",
             "capacity": 3,
             "vehicleType": "car"
        },
        "_id": "..."
    },
    "token": "..."
}
```

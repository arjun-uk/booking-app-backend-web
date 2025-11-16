# Booking API Documentation

This document lists the endpoints used by the example Booking web application.

Base URL: `{{VITE_API_BASE}}` (set `VITE_API_BASE` in `.env` for local dev)

## Endpoints

- `GET /bookings`
  - Description: Returns a list of bookings for the current user or tenant.
  - Response: `200` JSON array of booking objects.
  - Booking schema:
    - `id` (string)
    - `title` (string)
    - `date` (YYYY-MM-DD string)
    - `location` (string)

- `POST /bookings`
  - Description: Create a new booking.
  - Body: JSON
    - `title` (string)
    - `date` (YYYY-MM-DD string)
    - `location` (string)
  - Response: `201` created booking object.

## Error handling

- The client expects error responses to return a non-2xx HTTP status. The `api` client throws an Error including the response text.

## Example curl

```bash
curl -X GET "${VITE_API_BASE:-https://api.example.com}/bookings" -H "Accept: application/json"

curl -X POST "${VITE_API_BASE:-https://api.example.com}/bookings" \
  -H "Content-Type: application/json" \
  -d '{"title":"Meeting","date":"2025-11-18","location":"Office"}'
```

---
Notes: The app uses a thin repository (`src/data/repositories/bookingRepository.ts`) which calls `src/services/http.ts`. Swap `API_BASE` or implement mocked data in `data` to adapt to any backend.

## Payments API

- `POST /payments`
  - Description: Create a payment for a booking.
  - Body:
    - `booking_id` (number) — ID of the booking
    - `amount` (number) — amount in major units (e.g., 12.50)
    - `method` (string) — e.g., `card`, `stripe`, `paypal`
    - `details` (object) — optional payment provider details (token, etc.)
  - Response: `200` or `201` with payment record or provider redirect info.


# Booking App API Documentation

## Architecture Overview

This API follows **Clean Code Architecture** with the following layers:

1. **Controllers** - Handle HTTP requests/responses
2. **Services** - Business logic and use cases
3. **Repositories** - Data access layer
4. **Models** - Database entities
5. **DTOs** - Data Transfer Objects for type safety
6. **Middleware** - Authentication and authorization
7. **Policies** - Resource-level authorization

## Authentication

All protected endpoints require a Bearer token obtained from `/api/auth/login` or `/api/auth/register`.

Include the token in the Authorization header:
```
Authorization: Bearer {token}
```

## Base URL
```
http://localhost/api
```

## Authentication Endpoints

### Register
- **POST** `/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }
  ```
- **Response:** 201 Created with user and token

### Login
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** 200 OK with user and token

### Logout
- **POST** `/auth/logout`
- **Auth:** Required
- **Response:** 200 OK

### Refresh Token
- **POST** `/auth/refresh`
- **Auth:** Required
- **Response:** 200 OK with new token

## Service Endpoints

### List Services (Public)
- **GET** `/services`
- **Query Params:** `page`, `per_page`
- **Response:** Paginated services list

### Get Service Details (Public)
- **GET** `/services/{id}`
- **Response:** Service details

### Search Services (Public)
- **GET** `/services/search/query?q=massage`
- **Query Params:** `q` (search query), `page`, `per_page`
- **Response:** Filtered services

### Create Service (Admin Only)
- **POST** `/services`
- **Auth:** Required (admin)
- **Body:**
  ```json
  {
    "name": "Hair Cut",
    "price": 50.00,
    "description": "Professional hair cutting service",
    "duration_minutes": 30,
    "capacity": 1,
    "is_active": true
  }
  ```
- **Response:** 201 Created

### Update Service (Admin Only)
- **PUT** `/services/{id}`
- **Auth:** Required (admin)
- **Body:** Same as create (all fields optional)
- **Response:** 200 OK

### Delete Service (Admin Only)
- **DELETE** `/services/{id}`
- **Auth:** Required (admin)
- **Response:** 200 OK

## Service Provider Endpoints

### List Providers (Public)
- **GET** `/providers`
- **Query Params:** `page`, `per_page`
- **Response:** Verified providers list

### Get Provider Details (Public)
- **GET** `/providers/{id}`
- **Response:** Provider profile with services and reviews

### Provider Services (Public)
- **GET** `/providers/{providerId}/services`
- **Response:** Services offered by provider

### Provider Availability (Public)
- **GET** `/providers/{providerId}/availability`
- **Response:** Weekly availability slots

### Provider Reviews (Public)
- **GET** `/providers/{providerId}/reviews`
- **Query Params:** `page`, `per_page`
- **Response:** Customer reviews

### Create Provider Profile (Auth Required)
- **POST** `/providers`
- **Auth:** Required
- **Body:**
  ```json
  {
    "business_name": "John's Salon",
    "bio": "Professional styling since 2015",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postal_code": "10001"
  }
  ```
- **Response:** 201 Created

### Update Provider Profile (Provider/Admin Only)
- **PUT** `/providers/{id}`
- **Auth:** Required (provider or admin)
- **Body:** Same as create (all fields optional)
- **Response:** 200 OK

## Booking Endpoints

### List My Bookings (Auth Required)
- **GET** `/bookings`
- **Auth:** Required
- **Query Params:** `page`, `per_page`
- **Response:** User's bookings

### Get Booking Details (Auth Required)
- **GET** `/bookings/{id}`
- **Auth:** Required
- **Response:** Booking details

### Create Booking (Auth Required)
- **POST** `/bookings`
- **Auth:** Required
- **Body:**
  ```json
  {
    "provider_id": 1,
    "service_id": 1,
    "start_time": "2025-12-20 14:00:00",
    "end_time": "2025-12-20 14:30:00",
    "notes": "Please call before arrival",
    "price": 50.00
  }
  ```
- **Response:** 201 Created
- **Errors:** 422 if time slot is already booked

### Update Booking (Auth Required)
- **PUT** `/bookings/{id}`
- **Auth:** Required
- **Body:**
  ```json
  {
    "status": "confirmed",
    "notes": "Updated notes"
  }
  ```
- **Response:** 200 OK

### Cancel Booking (Auth Required)
- **POST** `/bookings/{id}/cancel`
- **Auth:** Required
- **Response:** 200 OK

### Confirm Booking (Provider/Admin Only)
- **POST** `/bookings/{id}/confirm`
- **Auth:** Required (provider or admin)
- **Response:** 200 OK

### Provider Bookings (Provider/Admin Only)
- **GET** `/bookings/provider/{providerId}`
- **Auth:** Required (provider or admin)
- **Query Params:** `page`, `per_page`
- **Response:** Provider's bookings list

## Payment Endpoints

### Create Payment (Auth Required)
- **POST** `/payments`
- **Auth:** Required
- **Body:**
  ```json
  {
    "booking_id": 1,
    "amount": 50.00,
    "payment_method": "credit_card"
  }
  ```
- **Response:** 201 Created

### Get Payment (Auth Required)
- **GET** `/payments/{id}`
- **Auth:** Required
- **Response:** Payment details

### Get Booking Payment (Auth Required)
- **GET** `/payments/booking/{bookingId}`
- **Auth:** Required
- **Response:** Payment for specific booking

### Process Payment (Permission: process_payment)
- **POST** `/payments/{id}/process`
- **Auth:** Required (with process_payment permission)
- **Response:** 200 OK

### Refund Payment (Auth Required)
- **POST** `/payments/{id}/refund`
- **Auth:** Required (customer or admin)
- **Response:** 200 OK

## Review Endpoints

### Create Review (Auth Required)
- **POST** `/reviews`
- **Auth:** Required
- **Body:**
  ```json
  {
    "booking_id": 1,
    "rating": 5,
    "comment": "Excellent service!"
  }
  ```
- **Response:** 201 Created
- **Note:** Only customer can review their booking

### Delete Review (Auth Required)
- **DELETE** `/reviews/{id}`
- **Auth:** Required (reviewer or admin)
- **Response:** 200 OK

## Availability Endpoints

### Add Availability Slot (Provider/Admin Only)
- **POST** `/availability`
- **Auth:** Required (provider or admin)
- **Body:**
  ```json
  {
    "service_provider_id": 1,
    "day_of_week": 0,
    "start_time": "09:00:00",
    "end_time": "17:00:00"
  }
  ```
- **Note:** day_of_week: 0=Sunday, 1=Monday, ..., 6=Saturday
- **Response:** 201 Created

### Update Availability Slot (Provider/Admin Only)
- **PUT** `/availability/{id}`
- **Auth:** Required (provider or admin)
- **Body:** Same as create (all fields optional)
- **Response:** 200 OK

### Delete Availability Slot (Provider/Admin Only)
- **DELETE** `/availability/{id}`
- **Auth:** Required (provider or admin)
- **Response:** 200 OK

## User Endpoints

### Get Profile (Auth Required)
- **GET** `/users/profile`
- **Auth:** Required
- **Response:** Current user profile with role

### Update Profile (Auth Required)
- **PUT** `/users/profile/{id}`
- **Auth:** Required (self or admin)
- **Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "newpassword123",
    "password_confirmation": "newpassword123"
  }
  ```
- **Response:** 200 OK

### List Users (Admin Only)
- **GET** `/users`
- **Auth:** Required (admin)
- **Query Params:** `page`, `per_page`
- **Response:** Paginated users list

### Create User (Admin Only)
- **POST** `/users`
- **Auth:** Required (admin)
- **Body:**
  ```json
  {
    "name": "New User",
    "email": "newuser@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "role_id": 2
  }
  ```
- **Response:** 201 Created

### Get User (Admin Only)
- **GET** `/users/{id}`
- **Auth:** Required (admin)
- **Response:** User details with role

### Update User (Admin Only)
- **PUT** `/users/{id}`
- **Auth:** Required (admin)
- **Body:** Same as create
- **Response:** 200 OK

### Delete User (Admin Only)
- **DELETE** `/users/{id}`
- **Auth:** Required (admin)
- **Response:** 200 OK

### List Users by Role (Admin Only)
- **GET** `/users/role/{roleName}`
- **Auth:** Required (admin)
- **Query Params:** `page`, `per_page`
- **Response:** Filtered users

## Response Format

All responses follow this structure:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": {}
}
```

## Status Codes

- `200 OK` - Successful GET, PUT, POST
- `201 Created` - Successful POST with new resource
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing/invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `422 Unprocessable Entity` - Validation errors
- `500 Internal Server Error` - Server error

## Middleware Protection

### Role Middleware
- `role:admin` - Only admin users
- `role:provider` - Only providers
- `role:provider,admin` - Providers and admins

### Permission Middleware
- `permission:process_payment` - Users with process_payment permission
- `permission:manage_services` - Users with manage_services permission

## Roles & Permissions

### Customer Role
- Permissions: view_bookings, create_booking, cancel_booking

### Provider Role
- Permissions: view_bookings, manage_services, manage_availability, process_payment, cancel_booking

### Admin Role
- Permissions: All permissions

## Error Handling

All errors are returned in JSON format with appropriate HTTP status codes.

Example validation error:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["The email has already been taken"]
  }
}
```

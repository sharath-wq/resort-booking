# Resort Booking Backend

This is the backend for the Resort Booking application, built with [NestJS](https://nestjs.com/). It provides a RESTful API for managing bookings.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Technologies Used](#technologies-used)

## Features

- Create new bookings
- Retrieve all existing bookings

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Docker](https://www.docker.com/)

## Getting Started

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/resort-booking.git
    cd resort-booking/resort-booking-backend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

### Running the Application

1.  **Start the database:**

    The application uses MongoDB as its database. A Docker Compose configuration is provided to easily run a MongoDB container.

    From the root of the project (`resort-booking`), run:

    ```bash
    docker-compose up -d
    ```

    This will start a MongoDB container in the background.

2.  **Start the backend server:**

    *   **Development Mode:**

        ```bash
        npm run start:dev
        ```

        The server will start on `http://localhost:4000` and will automatically restart on file changes.

    *   **Production Mode:**

        ```bash
        npm run build
        npm run start:prod
        ```

## API Endpoints

The following endpoints are available:

| Method | Endpoint    | Description         |
| :----- | :---------- | :------------------ |
| `POST` | `/bookings` | Creates a new booking |
| `GET`  | `/bookings` | Retrieves all bookings  |

### `POST /bookings`

Creates a new booking. The request body should be a JSON object with the following properties:

```json
{
  "name": "Sharath P",
  "email": "sharath@example.com",
  "phone": "9999999999",
  "checkInDate": "2025-11-10",
  "checkOutDate": "2025-11-12",
  "guests": 2,
  "roomType": "Deluxe"
}
```

## Technologies Used

- [NestJS](https://nestjs.com/) - A progressive Node.js framework
- [MongoDB](https://www.mongodb.com/) - NoSQL database
- [TypeORM](https://typeorm.io/) - TypeScript ORM
- [Docker](https://www.docker.com/) - Containerization
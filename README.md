# Resort Booking

This is a full-stack resort booking application with a Next.js frontend and a NestJS backend.

## Project Structure

- `resort-booking-frontend/`: The Next.js frontend application.
- `resort-booking-backend/`: The NestJS backend application.
- `docker-compose.yml`: Docker Compose configuration for running the MongoDB database.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Docker](https://www.docker.com/)

### Running the Entire Application

1.  **Start the database:**

    From the root of the project, run:

    ```bash
    docker-compose up -d
    ```

2.  **Run the backend:**

    Open a new terminal and navigate to the backend directory:

    ```bash
    cd resort-booking-backend
    npm install
    npm run start:dev
    ```

    The backend will be running on `http://localhost:4000`.

3.  **Run the frontend:**

    Open another terminal and navigate to the frontend directory:

    ```bash
    cd resort-booking-frontend
    npm install
    npm run dev
    ```

    The frontend will be running on `http://localhost:3000`.

Now you can access the application at `http://localhost:3000`.

For more detailed information about the frontend and backend, please see the `README.md` files in their respective directories.

# Resort Booking Frontend

This is the frontend for the Resort Booking application, built with [Next.js](https://nextjs.org/). It provides a user interface for viewing and creating bookings.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Available Routes](#available-routes)
- [Technologies Used](#technologies-used)

## Features

- View all existing bookings in a table
- A home page with a hero slider, services, and gallery sections

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)

## Getting Started

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/resort-booking.git
    cd resort-booking/resort-booking-frontend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

### Running the Application

1.  **Start the frontend server:**

    *   **Development Mode:**

        ```bash
        npm run dev
        ```

        The server will start on `http://localhost:3000`.

    *   **Production Mode:**

        ```bash
        npm run build
        npm run start
        ```

## Available Routes

The following routes are available:

| Route       | Description                                     |
| :---------- | :---------------------------------------------- |
| `/`         | The home page                                   |
| `/bookings` | Displays a table of all existing bookings       |

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework for production
- [React](https://reactjs.org/) - A JavaScript library for building user interfaces
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Re-usable components built using Radix UI and Tailwind CSS.
- [axios](https://axios-http.com/) - Promise based HTTP client for the browser and node.js
# DevOps Release Management Tracker

A full-stack release dashboard designed to track software versioning and streamline release management workflows. This application provides a centralized interface for monitoring deployment statuses across different environments.

## 🚀 Tech Stack

*   **Frontend:** React.js
*   **Backend:** Java / Spring Boot (REST API)
*   **Database:** H2 In-Memory Database
*   **Deployment:** Cloud Platforms (Frontend & Backend routed to public cloud endpoints)

## ✨ Features

*   **Version Tracking:** Monitor software versions and release lifecycles.
*   **RESTful Architecture:** Asynchronous data fetching and cross-origin request handling.
*   **Robust State Management:** Clean client-side rendering with React.
*   **Feature-Branching Workflow:** Developed using clean Git collaboration practices.

## 📂 Project Structure

*   `/frontend` - Contains the React.js client application.
*   `/backend` - Contains the Spring Boot server and API logic.

## 🛠️ Local Setup Instructions

To run this project locally, you will need to start both the backend server and the frontend development server.

### 1. Backend Setup
Navigate to the backend directory and start the Spring Boot application:
```bash
cd backend
# Run the Spring Boot wrapper (adjust if using Maven vs Gradle)
./mvnw spring-boot:run

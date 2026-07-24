# DevOps Release Management Tracker 🚀
**Live Demo:** [https://devops-release-tracker.vercel.app](https://devops-release-tracker.vercel.app)

A full-stack web application designed to track software versioning and manage DevSecOps release cycles. This project was built to demonstrate core Software Engineering principles, including Object-Oriented Programming (OOP), RESTful API design, and client-server architecture.

## 💻 Tech Stack
* **Frontend:** React.js, Vite, HTML5/CSS3
* **Backend:** Java, Spring Boot, Spring Data JPA
* **Database:** H2 Database (In-Memory)
* **Tools:** Git, GitHub Codespaces, Maven, npm

## ⚙️ Features
* **RESTful API:** Robust Java Spring Boot backend handling GET and POST requests.
* **State Management:** React frontend utilizing `useState` and `useEffect` hooks for seamless data rendering.
* **CORS Integration:** Secure cross-origin resource sharing configured to connect the client and server.
* **Responsive UI:** Clean, modern dashboard for logging and viewing software releases in real-time.

## 🧠 Challenges & Solutions
* **Challenge:** Managing Cross-Origin Resource Sharing (CORS) when connecting the React development server to the Spring Boot backend in a cloud environment.
* **Solution:** Implemented the `@CrossOrigin` annotation on the Spring Boot REST Controller to explicitly allow HTTP traffic from the frontend origin, ensuring secure and successful data fetching.
* **Challenge:** Transitioning from local development to a public cloud workspace (GitHub Codespaces) caused network blocking on internal ports.
* **Solution:** Reconfigured VS Code port visibility to "Public" and dynamically updated the React `fetch` API URLs to route to the newly exposed cloud endpoints rather than standard `localhost`.

## 🚀 How to Run Locally

### 1. Start the Java Backend
Navigate to the backend directory and run the Spring Boot server:
```bash
cd backend
./mvnw spring-boot:run
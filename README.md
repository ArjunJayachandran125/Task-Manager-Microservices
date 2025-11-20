# Task Management Microservices System
A modular and scalable microservices-based backend system built using Node.js, Express, MongoDB, and RabbitMQ.
This project demonstrates service separation, asynchronous inter-service communication, event-driven workflows, and clean architectural design.

## Overview
This system consists of three independently deployable microservices:
1. User Service
    User registration
    User login
    JWT-based authentication
    Input validation using Joi
    Handles all user-specific logic
2. Task Service
    Create tasks
    Update task status
    Retrieve tasks with pagination and filtering
    Publishes task-related events to RabbitMQ

3. Notification Service
    Subscribes to RabbitMQ queues
    Listens for task-related events
    Processes and logs notifications (simulated notification system)
    Communication Pattern
    REST communication between User and Task services
    Asynchronous, event-driven communication via RabbitMQ between Task and Notification services.

## Tech Stack
- Component	Technology
- Backend Framework	Node.js, Express
- Database	MongoDB
- Messaging Queue	RabbitMQ
- Authentication	JSON Web Tokens (JWT)
- Validation	Joi
- Message Broker Client	amqplib
- Environment Variables	dotenv

## Architecture (Monorepo Structure)
root/
│── user-service/
│── task-service/
│── notification-service/
│── package.json
│── .gitignore
│── README.md

### Each service contains:
- Its own server
- Itsown database connection
- Its own .env file
- Its own routing, controllers, and utilities

## Getting Started
1. Step 1: Clone the Repository
git clone <repository-url>
cd <project-folder>

2. Step 2: Install Dependencies
Run this inside each service:
npm install

3. Step 3: Configure Environment Variables
Each service requires a .env file:
PORT=
MONGO_URI=
JWT_SECRET=          

4. Step 4: Start RabbitMQ
If installed locally:
rabbitmq-server

5. Step 5: Start Each Microservice
cd user-service && npm run dev
cd task-service && npm run dev
cd notification-service && npm run dev

## Event Flow
Example: When a task is created
- The Task Service publishes an event (e.g., task_created) to a RabbitMQ queue.
- The Notification Service consumes the event.
- The Notification Service processes the event and logs a notification.
- This architecture enables loose coupling and scalability between services.

## Testing the APIs
Recommended tools:
Postman
Thunder Client

## Testing order:
- Register a new user
- Login to obtain a JWT
- Create a task
- Update a task
- Observe the Notification Service logs for received events

## Future Enhancements
- API Gateway implementation
- Docker and Docker Compose setup
- Centralized logging (Winston, Morgan, ELK)
- Kafka integration for advanced event streaming
- Service discovery using Consul or Eureka
- Load balancing and rate limiting
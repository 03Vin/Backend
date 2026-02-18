# Scalability & Architecture Notes

## Current Architecture
- **Monolithic API**: Node.js/Express server handling Auth and Task logic.
- **Database**: MongoDB (NoSQL) for flexible schema and high write throughput.
- **Frontend**: SPA (Single Page Application) with React.

## Scalability Strategies

### 1. Horizontal Scaling
- **Load Balancing**: Run multiple instances of the Node.js server behind a load balancer (Nginx, AWS ALB).
- **Statelessness**: The API is stateless (JWT used for auth), facilitating easy horizontal scaling.

### 2. Database Scaling
- **Sharding**: Distribute data across multiple machines.
- **Replication**: Use replica sets for high availability and read-heavy workloads.
- **Caching**: Implement Redis to cache frequently accessed data (e.g., user profiles, task lists) to reduce DB load.

### 3. Microservices (Future)
- **Decomposition**: Break the monolith into `Auth Service` and `Task Service`.
- **Communication**: Use RabbitMQ or Kafka for asynchronous communication between services.

### 4. Containerization
- **Docker**: Containerize the application for consistent deployment environments.
- **Kubernetes**: Orchestrate containers for auto-scaling and management.

## Security
- **Rate Limiting**: specific middleware to prevent abuse.
- **Input Validation**: `zod` or `joi` for strict schema validation.
- **Helmet**: Secure HTTP headers.

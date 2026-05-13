# Kawei Construction Services - Implementation Guide

## 📋 Complete Setup & Deployment Instructions

### Prerequisites
- Docker & Docker Compose installed
- Node.js 18+ (for local development)
- PostgreSQL 15+ (if not using Docker)
- Git

---

## 🚀 Quick Start with Docker (Recommended)

### 1. Clone Repository
```bash
git clone https://github.com/rexyrex531-sketch/rexyrex531-sketch-kawei-construction-docs.git
cd rexyrex531-sketch-kawei-construction-docs/src-code
```

### 2. Start All Services
```bash
docker-compose up -d
```

### 3. Access Applications
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Database:** localhost:5432
- **Redis:** localhost:6379

---

## 🔧 Manual Local Setup

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env

# Update .env with your database credentials
DATABASE_URL=postgresql://user:password@localhost:5432/kawei_construction

# Run migrations
npm run prisma:migrate

# Start server
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env

# Update .env
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

---

## 📊 Database Schema

The application uses 7 main models:
1. **User** - Application users
2. **Project** - Construction projects
3. **TeamMember** - Project team assignments
4. **Document** - Project documents
5. **ProjectUpdate** - Project status updates
6. **Quote** - Project quotes
7. **Message** - Team communications

---

## 🔐 Authentication

- JWT-based authentication
- Token expiration: 7 days
- Roles: client, team, manager, admin

---

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects` - List projects
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/team/add` - Add team member

---

## 🐳 Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend

# Rebuild containers
docker-compose up -d --build
```

---

## 📦 Deployment to Production

### AWS EC2 Deployment
1. Launch EC2 instance (Ubuntu 22.04)
2. Install Docker & Docker Compose
3. Clone repository
4. Configure environment variables
5. Run `docker-compose up -d`

### Heroku Deployment
```bash
heroku create kawei-construction
heroku addons:create heroku-postgresql:standard-0
git push heroku main
```

---

## 🔍 Testing

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "client"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

---

## 📝 Environment Variables

**Backend (.env)**
```
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/kawei_construction
JWT_SECRET=your_jwt_secret_key_here
REDIS_URL=redis://localhost:6379
```

**Frontend (.env)**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🐛 Troubleshooting

### Database Connection Error
- Check PostgreSQL is running
- Verify DATABASE_URL
- Check port 5432 is open

### Port Already in Use
```bash
# Kill process on port
lsof -ti:5000 | xargs kill -9
```

### Build Fails
```bash
# Clear Docker cache
docker-compose down -v
docker system prune -a
```

---

## 📚 Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Express Docs](https://expressjs.com/)
- [Prisma Docs](https://www.prisma.io/docs/)
- [Docker Docs](https://docs.docker.com/)

---

## 💬 Support

For support, contact: info@kawei.com

---

**Last Updated:** 2024
**Version:** 1.0.0
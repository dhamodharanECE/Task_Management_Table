# Task Manager App - MERN Stack
A full-stack Task Manager application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) that allows users to create, view, update, and delete tasks.

# 🚀 Features
CRUD Operations: Create, Read, Update, and Delete tasks

Task Management: Add titles, descriptions, and status for each task

Status Tracking: Track task progress (Pending, In Progress, Completed)

Real-time Updates: Instant UI updates when tasks are modified

Responsive Design: Works on desktop and mobile devices

RESTful API: Clean API endpoints for all operations

# 🛠️ Tech Stack

Frontend

React.js - UI framework

Axios - HTTP client for API calls

CSS3 - Styling and responsive design

Backend

Node.js - Runtime environment

Express.js - Web framework

MongoDB - Database

Mongoose - ODM for MongoDB

CORS - Cross-origin resource sharing

dotenv - Environment variables

# 📁 Project Structure:

```
project/
├── backend/
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.js
    │   │   └── TaskList.js
    │   ├── pages/
    │   │   └── Home.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   └── App.css
    ├── package.json
    └── public/
```
# 🚀 Quick Start

Prerequisites

Node.js (v14 or higher)

MongoDB (local or Atlas)

npm or yarn

# 🚀 Installation

Clone the repository

bash
```
git clone 
```
```
cd Task_Management_Table
```

# Backend Setup

bash

# Navigate to backend directory

cd backend

# Install dependencies
```
npm install
```
# Create environment file

```
MONGODB_URI=mongodb://localhost:27017/Task_Data
```
```
PORT=5000
```

# Start the backend server
```
npm run dev
```

Frontend Setup

bash
# Open new terminal and navigate to frontend directory

cd frontend

# Install dependencies
```
npm install
```

# Start the frontend development server
npm start
Access the Application

Backend API:
```
http://localhost:5000
```
Frontend App:
```
http://localhost:3000
```

# ⚙️ Environment Variables

Backend (.env)

env
```
MONGODB_URI=mongodb://localhost:27017/Task_Data
```
```
PORT=5000
```
Frontend (.env)

env
```
REACT_APP_API_URL=http://localhost:5000/api
```

# 📡 API Endpoints

Method	Endpoint	Description
```
GET	/api/tasks	Get all tasks
GET	/api/tasks/:id	Get single task
POST	/api/tasks	Create new task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task
```
# Example API Usage

Create a Task

bash

curl -X POST 
```
http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn React","description":"Complete React tutorial","status":"pending"}'
```
Get All Tasks

bash
curl
```
http://localhost:5000/api/tasks
```

# 🗃️ Database Schema
```
javascript
{
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

# 🎯 Available Scripts

Backend Scripts
```
bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
Frontend Scripts
bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
```           
# 🐛 Troubleshooting

Common Issues

MongoDB Connection Error

Ensure MongoDB is running locally or Atlas connection string is correct

Check if the database name in connection string matches

Port Already in Use

bash

# Kill process on port 5000

npx kill-port 5000

# Or change PORT in .env file

CORS Issues

Verify backend CORS configuration allows frontend origin

Check if frontend API URL matches backend server

Module Not Found

bash

# Clear cache and reinstall
```
rm -rf node_modules
```
```
npm install
```

# Debugging Tips

Check server logs for MongoDB connection status

Use browser developer tools to inspect API calls

Test API endpoints directly with Postman or curl

Verify environment variables are properly set

# 🚀 Deployment

Backend Deployment (Render/Railway)

Push code to GitHub

Connect repository to Render/Railway

Set environment variables in deployment platform

Deploy

Frontend Deployment (Vercel/Netlify)

Build the project: 
```
npm run build
```
Upload build folder to hosting platform

Set environment variables

Deploy

Environment Variables for Production

env

# Backend
```
MONGODB_URI=mongodb://localhost:27017/Task_Data
```
```
PORT=10000
```
NODE_ENV=production

# Frontend
```
REACT_APP_API_URL=http://localhost:5173/
````

# 📝 Development Guidelines

Code Structure

Backend follows MVC pattern

Frontend uses component-based architecture

Separate services for API calls

Proper error handling throughout

Best Practices

Use meaningful commit messages

Follow consistent code formatting

Validate inputs on both frontend and backend

Handle errors gracefully

Use environment variables for configuration

# 🤝 Contributing
Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

# 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

# 👨‍💻 Author

Dhamodharan S

GitHub: @dhamodharanECE

# 🙏 Acknowledgments

MERN stack documentation

MongoDB University

React.js community

Express.js framework

# 📞 Support
If you have any questions or run into issues, please create an issue in the GitHub repository or contact the development team.

Happy Coding! 🎉
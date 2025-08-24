# Employee Management System

A complete MERN stack application for managing employee records with authentication and access control.

## Features

- User authentication (Login/Register)
- Role-based access control (Admin, Manager, User)
- CRUD operations for employee records
- Dashboard with employee statistics
- Search and filter employees by department
- Form validation
- Responsive design

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs for password hashing
- express-validator for validation

### Frontend
- React.js
- React Router
- Axios
- Bootstrap 5
- Formik & Yup for form handling and validation
- React-toastify for notifications
- React-datepicker
- JWT-decode

## Project Structure

```
├── backend
│   ├── controllers       # Route controllers
│   ├── middleware        # Custom middleware
│   ├── models            # MongoDB models
│   └── routes            # API routes
├── frontend
│   ├── public            # Static files
│   └── src
│       ├── components    # React components
│       ├── context       # Context API components
│       ├── pages         # Page components
│       └── utils         # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v14.x or later)
- MongoDB

### Installation

1. Clone the repository
   ```
   git clone https://github.com/yourusername/employee-management-system.git
   cd employee-management-system
   ```

2. Install backend dependencies
   ```
   cd backend
   npm install
   ```

3. Create a `.env` file in the backend directory with the following:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/employee_management
   JWT_SECRET=your_jwt_secret_key
   ```

4. Install frontend dependencies
   ```
   cd ../frontend
   npm install
   ```

### Running the Application

1. Start the backend server
   ```
   cd backend
   npm run dev
   ```

2. Start the frontend application
   ```
   cd frontend
   npm start
   ```

3. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create a new employee (Admin/Manager only)
- `PUT /api/employees/:id` - Update employee (Admin/Manager only)
- `DELETE /api/employees/:id` - Delete employee (Admin only)

## Access Control

- **Admin**: Full access to all operations
- **Manager**: Can create and update employees, but cannot delete
- **User**: Can view employees only

## License

This project is licensed under the MIT License.

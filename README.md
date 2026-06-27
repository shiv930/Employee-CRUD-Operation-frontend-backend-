# Employee CRUD Operation (Frontend + Backend)

A full-stack Employee Management System built using React, Node.js, Express.js, and MongoDB. This project allows users to Create, Read, Update, and Delete employee records through a modern web interface.

---

## 🚀 Features

- Add New Employee
- View All Employees
- Update Employee Details
- Delete Employee Records
- REST API Integration
- MongoDB Database Storage
- Responsive UI using Tailwind CSS
- Axios for API Requests

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS

---

## 📁 Project Structure

```bash
Employee-CRUD-Operation-frontend-backend
│
├── client
│   ├── src
│   │   ├── api
│   │   ├── pages
│   │   ├── routes
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── src
│   ├── config
│   ├── controller
│   ├── models
│   ├── routes
│   └── middleware
│
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/your-username/Employee-CRUD-Operation-frontend-backend.git
```

```bash
cd Employee-CRUD-Operation-frontend-backend
```

---

### 2. Install Backend Dependencies

```bash
npm install
```

---

### 3. Install Frontend Dependencies

```bash
cd client

npm install
```

---

## 🔗 MongoDB Configuration

Create a `.env` file in the root directory:

```env
PORT=3000

MONGO_URI=mongodb://0.0.0.0/employees-crud
```

---

## ▶️ Run Backend

```bash
npm start
```

or

```bash
npx nodemon
```

---

## ▶️ Run Frontend

```bash
cd client

npm run dev
```

---

## 🌐 API Endpoints

### Create Employee

```http
POST /api/employees/create
```

### Get All Employees

```http
GET /api/employees
```

### Get Single Employee

```http
GET /api/employees/:employeeId
```

### Update Employee

```http
PATCH /api/employees/update/:employeeId
```

### Delete Employee

```http
DELETE /api/employees/delete/:employeeId
```

---

## 📄 Employee Schema

```js
{
  employeeName: String,
  email: String,
  mobile: String,
  designation: String,
  employeeId: String,
  company: String,
  address: String
}
```

---

## 📸 Screenshots

Add screenshots of:

- Employee Registration Form
- Employee List Page
- Update Employee Page
- MongoDB Collection

---

## 🎯 Future Improvements

- Authentication & Authorization
- Search Employees
- Pagination
- Form Validation using React Hook Form
- Redux Toolkit Integration
- Employee Profile Image Upload

---

## 👨‍💻 Author

Developed by Devendra Dhote

---

## 📜 License

This project is open-source and available under the MIT License.

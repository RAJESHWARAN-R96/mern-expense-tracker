# MERN Expense Tracker

A full-stack Expense Tracker application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It allows users to manage their daily expenses with features to add, view, edit, and delete expense records.

## Features

- Add new expenses with description, amount, category, and date.
- View all recorded expenses.
- Edit existing expense details.
- Delete expenses.
- Store expense records in MongoDB.
- Responsive user interface.
- REST API integration between frontend and backend.

## Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB

## Project Structure

```text
expense_tracker/
│
├── client/
│   ├── src/
│   │   ├── services/
│   │   │   └── expenseService.js
│   │   ├── App.jsx
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── server/
│   ├── src/
│   │   ├── server.js
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd expense_tracker
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/expenses`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve all expenses |
| POST | `/api/expenses` | Add a new expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses  | Delete an expense |

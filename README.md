# Team Availability Tracker

A full-stack web application that helps teams manage and monitor member availability through an interactive dashboard. Availability changes are saved in an SQLite database and reflected in the UI only after successful server confirmation.

## Features

- Display all team members with their names and roles.
- Toggle member availability between Available and Unavailable.
- Green cards indicate available members.
- Grey cards indicate unavailable members.
- Live available-member count.
- Availability percentage and progress indicator.
- Persistent availability status using SQLite.
- Server-confirmed updates with error handling.
- Responsive desktop, tablet and mobile layouts.

## Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS

**Backend**
- Python
- Flask
- Flask-CORS
- REST API

**Database**
- SQLite

## Project Structure

```text
Team-Availability-Tracker/
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── requirements.txt
│   └── test_database.py
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── screenshots/
│   ├── desktop-screenshot.png
│   └── mobile-screenshot.png
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/asindinesh/Team-Availability-Tracker.git
cd Team-Availability-Tracker
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python app.py
```

Backend URL: `http://127.0.0.1:5000`

The SQLite database and sample members are initialized automatically.

### 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/members` | Retrieve all team members |
| PATCH | `/members/<id>` | Update member availability |

### Example PATCH Request

```json
{
  "available": false
}
```

## Reliability

- Availability changes are saved to the SQLite database.
- UI changes only after successful API confirmation.
- Failed requests preserve the previous availability state.
- Available-member count is calculated from confirmed member data.
- Refreshing the application preserves saved availability.

## Learning Outcomes

- React component development and state management.
- Python Flask backend development.
- REST API integration using GET and PATCH.
- SQLite database operations.
- Frontend and backend communication.
- Error handling and data persistence.
- Responsive web application development.

## Author

**Asin Dinesh**

GitHub: https://github.com/asindinesh

---

Developed as a full-stack development project.

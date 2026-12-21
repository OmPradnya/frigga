![Node.js CI](https://github.com/OmPradnya/frigga/actions/workflows/node.js.yml/badge.svg)

# Summary

This project is a **production-hardened MERN (MongoDB, Express.js, React.js, Node.js) Expense Tracker** engineered with a primary focus on **automated testing, environment isolation, and continuous integration (CI) quality gates**—rather than treating CI/CD and verification as an afterthought to basic CRUD functionality.

Every code change pushed to `main` or opened via a pull request is gated by an automated **GitHub Actions CI pipeline (`.github/workflows/node.js.yml`)** running on clean `ubuntu-latest` (Node.js 22) environments:
- **Zero-Regression Release Gates:** Enforces static code analysis (`oxlint`), Vite production bundle verification (`npm run build`), backend syntax validation (`node --check`), and end-to-end API integration tests (`node --test`) before changes are considered release-ready.
- **Isolated Test Database Architecture:** Decouples live application data (`expense_tracker`) from automated CI test runs (`expense_test`) on MongoDB Atlas, enabling destructive integration tests (`POST -> GET -> DELETE` and negative `400` validation checks) to execute on ephemeral ports (`app.listen(0)`) with automatic teardown and zero risk to production state.
- **Defensive Full-Stack Boundaries:** Pairs Mongoose schema constraints, MongoDB `ObjectId` guards, and centralized Express error-handling middleware with a responsive React client featuring real-time category/keyword filtering, localized (`en-IN`) timestamps, and live total calculations.


# MERN Expense Tracker


A minimal, full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** Expense Tracker application built with a clean, low-footprint architecture, strict schema validation, centralized error handling, automated integration tests, and cloud persistence via MongoDB Atlas.

---

## 1. Project Description & Core Features

**Problem Statement:** Everyday personal expense tracking often suffers from either overly bloated spreadsheets or apps without clear validation and categorization. This application provides a fast, reliable way to record, categorize, filter, and manage daily expenses with real-time total calculation and persistent cloud storage.

### Core Features
- **Expense Logging (`POST /api/expenses`):** Add expenses with a title (up to 80 characters), positive monetary amount (`₹`), and category (`Food`, `Transport`, `Bills`, or `Other`).
- **Chronological Feed & Timestamps (`GET /api/expenses`):** Automatically records creation timestamps (`createdAt`) in MongoDB and displays localized (`en-IN`) date and time alongside each entry, sorted newest first.
- **Real-Time Filtering & Live Totals:** Filter expenses dynamically by category or search keyword in the UI while automatically recalculating the displayed total (`₹`).
- **Safe Deletion (`DELETE /api/expenses/:id`):** Validates MongoDB `ObjectId` format before deletion and returns structured HTTP status codes (`400` for invalid IDs, `404` when not found, `200` on success).
- **End-to-End Validation & Error Handling:** Combines Mongoose schema constraints and centralized Express error-handling middleware with a responsive React error alert banner.

---

## 2. Technologies Used & Application Architecture

### Tech Stack
- **Database:** MongoDB Atlas (Mongoose ODM v8)
- **Backend:** Node.js (ES Modules), Express.js v4, CORS, dotenv
- **Frontend:** React.js (Vite), Fetch API, React Hooks (`useState`, `useEffect`)
- **Testing & CI:** Node.js native test runner (`node:test`, `node:assert`), Oxlint, GitHub Actions

### Architecture Overview

```text
+-----------------------------------+       HTTP / JSON (REST API)       +-----------------------------------+
|         React Frontend            | <--------------------------------> |       Express.js Backend          |
|       (frontend/src/App.jsx)      |    GET, POST, DELETE /api/expenses |       (backend/server.js)         |
| - State & Live Total Calculation  |                                    | - Schema & ObjectId Validation    |
| - Category Filter & Search        |                                    | - Centralized Error Middleware    |
| - Error Banner UI                 |                                    +-----------------+-----------------+
+-----------------------------------+                                                      |
                                                                                           | Mongoose ODM
                                                                                           v
                                                                         +-----------------------------------+
                                                                         |          MongoDB Atlas            |
                                                                         | - expense_tracker (Live App DB)   |
                                                                         | - expense_test (Isolated Test DB) |
                                                                         +-----------------------------------+
```

### Repository Structure
```text
fregga/
├── .github/workflows/
│   └── ci.yml               # GitHub Actions CI (frontend lint/build + backend syntax/tests)
├── backend/
│   ├── .env.example         # Environment variable template
│   ├── package.json         # Backend dependencies & scripts (start, test)
│   ├── server.js            # Express app, Mongoose Expense model, routes & error middleware
│   └── server.test.js       # Automated API validation & CRUD integration tests
├── frontend/
│   ├── package.json         # Frontend dependencies & Vite scripts
│   └── src/
│       └── App.jsx          # Single-component React UI with filters, timestamps & error handling
├── screenshots/
│   └── app-demo.png         # Application demonstration screenshot
├── .gitignore
└── README.md
```

---

## 3. Installation & Execution Instructions

### Prerequisites
- **Node.js** v20 or higher
- A **MongoDB Atlas** cluster URI (or local MongoDB instance)

### Step 1: Clone the Repository
```bash
git clone https://github.com
cd fregga
```

### Step 2: Configure & Start the Backend
```bash
cd backend
npm install
```
Create a `.env` file in `backend/` based on `backend/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/expense_tracker?retryWrites=true&w=majority
```
Start the backend server:
```bash
npm start
```
The API will start on `http://localhost:5000`.

### Step 3: Start the Frontend
Open a second terminal from the repository root:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

---

## 4. Screenshots / Demonstration
<img width="641" height="528" alt="image" src="https://github.com/user-attachments/assets/1bc69e8b-22c0-4fb3-932b-de0ac74a80f5" />

## Database Screenshot (MongoDB Atlas)

<img width="914" height="707" alt="image" src="https://github.com/user-attachments/assets/527fce1d-3306-4d4e-9e37-06b914e9569d" />



* **Production Release Gate Verification:** Demonstrates a successful automated CI run (`node.js.yml`) executing two isolated parallel jobs on `ubuntu-latest` (Node.js 22):
  1. **Frontend Lint & Build:** Verifies dependency integrity (`npm ci`), static code quality (`npm run lint`), and Vite production bundle compilation (`npm run build`).
  2. **Backend Syntax & Tests:** Validates Express server syntax (`node --check server.js`) and executes end-to-end API integration tests (`npm test`) against an isolated `expense_test` database on MongoDB Atlas using encrypted repository secrets.
Use code with caution.
<img width="1859" height="837" alt="image" src="https://github.com/user-attachments/assets/67c27f62-ada5-4a20-899c-6d7d61ecf551" />
<img width="1885" height="824" alt="image" src="https://github.com/user-attachments/assets/3074dad6-0cca-455d-8d81-e38645b889ba" />


### Quick Walkthrough
1. Enter an expense title (e.g., `Coffee`), amount (`120`), and select a category (`Food`), then click **Add**.
2. Verify the item appears immediately at the top of the list with its formatted date/time and updates the **Total (`₹`)** header.
3. Use the category filter or search input to narrow down entries, or click **Delete** to remove an entry from MongoDB Atlas.

---

## 5. Testing & Known Limitations

### Running Automated Tests
The backend includes integration tests built with Node's native `node:test` and `node:assert` modules (`backend/server.test.js`). Tests automatically target a separate `expense_test` database on the configured cluster so live `expense_tracker` records are never modified.

```bash
cd backend
npm test
```

**Verified Test Coverage:**
- Rejects invalid `POST /api/expenses` payloads (empty title, negative amount) with HTTP `400` and descriptive validation messages.
- Verifies the full `POST` (`201`) -> `GET` (`200`) -> `DELETE` (`200`) lifecycle end-to-end and cleans up test documents automatically.

<img width="648" height="249" alt="image" src="https://github.com/user-attachments/assets/e9e70b81-fe3e-46f3-9ac1-2acf4a73fc34" />


### Known Limitations
- **Single-User Scope:** There is currently no user authentication or multi-tenant workspace separation; all records share a single collection.
- **No Edit-in-Place Endpoint:** Expenses can be created, filtered, and deleted, but updating an existing entry requires deleting and re-adding it (`PUT`/`PATCH` not yet implemented).
- **Client-Side Filtering:** Search and category filtering occur in memory on the fetched list, which works well for personal logs but would benefit from server-side pagination for large datasets.

---

## 6. Code0 (`frigga.code0`) Usage Experience

During development, the **Code0 VS Code extension (`frigga.code0`)** was connected to the workspace and used to generate, structure, and verify the core backend data model and creation pipeline across three focused activities:

1. **Mongoose Data Modeling & Schema Validation (`expenseSchema`)**
   - **How Code0 Helped:** Generated the `expenseSchema` definition in ES module syntax with strict field-level constraints: `title` (`String`, `required`, `trim`, `maxlength: 80`), `amount` (`Number`, `required`, `min: 0.01`), `category` (`String` enum `['Food', 'Transport', 'Bills', 'Other']` with default `'Other'`), and automatic `{ timestamps: true }`.
   - **Independent Verification:** Inspected the generated schema rules against invalid edge cases (empty/whitespace-only titles, values below `0.01`, and unsupported category strings) and verified that Mongoose rejects malformed documents before database insertion.
   - **Outcome:** Established a strongly typed, self-validating MongoDB document structure with built-in `createdAt` tracking.

2. **REST Endpoint Scaffolding (`POST /api/expenses`)**
   - **How Code0 Helped:** Scaffolded the asynchronous `POST /api/expenses` Express route handler to instantiate `new Expense(req.body)`, persist it via `await expense.save()`, and return the newly created document with HTTP status `201`.
   - **Independent Verification:** Adapted Code0's modular `express.Router()` output directly into our single-file `backend/server.js` architecture (`app.post('/api/expenses', ...)`), then tested live persistence against MongoDB Atlas and automated `node:test` assertions.
   - **Outcome:** Achieved clean, zero-boilerplate expense creation with accurate `201 Created` JSON responses.

3. **Asynchronous Error Forwarding & Middleware Integration (`next(err)`)**
   - **How Code0 Helped:** Structured the `try / catch (error) { next(error); }` error-delegation pattern inside the route handler so database and schema validation exceptions propagate cleanly instead of hanging requests or crashing the Node process.
   - **Independent Verification:** Wired `next(err)` into our centralized Express error-handling middleware in `backend/server.js` and ran negative test cases (`{ title: '', amount: -5 }`) to confirm HTTP `400` JSON `{ error }` responses.
   - **Outcome:** Guaranteed predictable, standardized error handling across the API boundary and CI test suite.


4. **Pre-Submission Security & Code Quality Audit**
   - **How Code0 Helped:** Reviewed repository configuration, `.gitignore` rules, CORS setup, and environment variable handling prior to pushing to a public GitHub repository.
   - **Independent Verification:** Ran `git status` and inspected tracked files to confirm `backend/.env` and `node_modules/` were excluded while `backend/.env.example` documented required variables safely.
   - **Outcome:** Published a clean, secret-free public repository with clear onboarding instructions.

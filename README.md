# Student Management Dashboard (StudentHub)

## Project Description

**StudentHub** is a responsive React frontend application for managing student records in a clean, organized dashboard interface. Built as an individual React mini project, it lets users view academic summary statistics, search students by name, register new students with inline form validation, and inspect individual student profiles using dynamic routing. All student data is stored locally in the browser using `localStorage`, so newly added students remain saved after refreshing the page.

## Technologies Used

- **React 19** — Functional components, hooks (`useState`, `useEffect`, `useContext`, `useRef`), Context API, and custom hooks
- **React Router DOM 7** — Client-side navigation, nested layouts, dynamic routes (`/students/:id`), URL query parameters, and custom 404 routing
- **Vite** — Fast local development server and production bundler
- **Lucide React** — Clean icon library
- **CSS3** — Responsive stylesheet using Flexbox, CSS Grid, CSS custom properties, and media queries
- **Browser LocalStorage** — Client-side persistence without requiring a backend or database
- **ESLint** — Code quality and React Hooks linting

## Application Features

1. **Home Page (`/`)**
   - Displays a welcome banner and brief overview of the application.
   - Provides quick navigation cards and buttons to Dashboard, Students, Add Student, and About pages.
2. **Dashboard Page (`/dashboard`)**
   - Displays live summary cards for **Total Students**, **Active Students**, and **Total Courses**.
   - Shows a **Recently Added Students** table with status badges and a quick link to the full student list.
3. **Students Page (`/students`)**
   - Displays all students with **Name**, **Email**, **Course**, **Status**, and a **View** button.
   - Supports live search by student name with URL query syncing (also accessible from the top navbar search bar), a clear button, and a result counter.
4. **Add Student Page (`/add-student`)**
   - Controlled form containing **Student Name**, **Email Address**, **Phone Number**, and **Course**.
   - Includes client-side validation with clear inline error messages (required fields, valid email format, 10-digit phone number, and course selection).
   - Saves newly added students to React state and `localStorage`, then redirects back to the Students list.
5. **Student Details Page (`/students/:id`)**
   - Uses a dynamic route to retrieve and display complete information for a selected student by unique ID.
   - Includes a styled fallback message for invalid/missing student IDs and a **Back to Students** button.
6. **About Page (`/about`)**
   - Explains the purpose of the Student Management Dashboard and summarizes the React concepts implemented.
7. **Not Found Page (`*`)**
   - Custom 404 page for invalid routes with a **Back to Home** button.
8. **Responsive UI**
   - Works smoothly across desktop, tablet, and mobile screens with a collapsible navigation drawer and horizontally scrollable tables.

## Project Structure

```text
src/
├── components/
│   ├── common/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatusBadge.jsx
│   ├── dashboard/
│   │   ├── RecentStudents.jsx
│   │   └── StatCard.jsx
│   └── students/
│       └── StudentTable.jsx
├── context/
│   ├── studentContextObject.js
│   └── StudentContext.jsx
├── data/
│   └── students.js
├── hooks/
│   └── useStudents.js
├── pages/
│   ├── About.jsx
│   ├── AddStudent.jsx
│   ├── Dashboard.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── StudentDetails.jsx
│   └── Students.jsx
├── utils/
│   └── validation.js
├── App.jsx
├── index.css
└── main.jsx
```

## Installation Instructions

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (included with Node.js)

### Setup Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/AmruthaHasini-KLU/react-student-management-dashboard.git
   ```
2. Navigate into the project directory:
   ```bash
   cd react-student-management-dashboard
   ```
3. Install project dependencies:
   ```bash
   npm install
   ```

## Commands to Run the Application

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server (usually at `http://localhost:5173`) |
| `npm run build` | Build the production bundle into the `dist/` folder |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality and React hook rules |

To start the application locally:

```bash
npm run dev
```

## Application Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Dashboard Page
![Dashboard Page](screenshots/dashboard.png)

### Students Page
![Students Page](screenshots/students.png)

### Add Student Page
![Add Student Page](screenshots/add-student.png)

### Student Details Page
![Student Details Page](screenshots/student-details.png)

### About Page
![About Page](screenshots/about.png)

### 404 Not Found Page
![Not Found Page](screenshots/not-found.png)

### Mobile Responsive View
<img src="screenshots/mobile-students.png" alt="Mobile Responsive View" width="320" />

## Live Deployment Link

- **Live Demo:** Not deployed yet — add your deployed URL (e.g., Vercel or Netlify) here if available.

## Notes

- Initial mock student data is loaded from `src/data/students.js`.
- Any newly added student is saved in browser `localStorage` under the `students` key.
- To reset back to the default mock data, clear the `students` key from your browser's DevTools (`Application` → `Local Storage`).

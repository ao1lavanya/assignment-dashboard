# Assignment & Review Dashboard

A responsive React + Tailwind dashboard with Student and Admin (Professor) roles. No backend; data persists in localStorage.

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```
Use the login screen to pick one of 2 admins or 5 students. To reset data, clear localStorage.

## Folder structure
```
src/
  context/AppContext.jsx   # global state, localStorage, actions
  data/seed.js             # seeded users, assignments, submissions
  components/
    Login, Header, ProgressBar, StatusBadge, EmptyState, ConfirmModal
    student/  StudentDashboard, AssignmentCard
    admin/    AdminDashboard, AssignmentForm
  App.jsx, main.jsx, index.css
```

## Component architecture
`App` shows Login, or Header plus the dashboard for the user's role. Dashboards read and update data through the `useApp()` hook (Context API). Small shared components (ProgressBar, StatusBadge, ConfirmModal, EmptyState) are reused by both roles.

## Key design decisions
- Context API + useState/useEffect; enough for this size, no extra library.
- Submissions are stored as `"assignmentId:studentId"` keys, so status is a simple lookup and deleting an assignment cleans them up.
- Role-based data: students see only assignments assigned to them; admins only see ones they created.
- Two-step submission: "Yes, I have submitted" then a final confirmation dialog.
- Loading state (simulated), error state (corrupted/unsavable storage), empty states.
- Bonus: search, status filter, sorting, overdue highlight, dark mode, animations, ARIA labels and Escape-to-close dialogs.

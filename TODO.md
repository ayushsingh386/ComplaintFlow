# ComplaintFlow — Outcome Checklist

## Authentication and role selection
- [x] Provide Login, Registration, Forgot Password, and password-reset completion pages using Supabase Auth.
- [x] Support User and Admin roles, password visibility toggle, validation, and helpful error messages.
- [x] Authenticate with Supabase email/password sign-up and sign-in; support sign-out and derive User/Admin access from the trusted Supabase `app_metadata.role` claim. Admin access is not self-selectable.

## User dashboard
- [x] Show total, pending, in-progress, and resolved complaint counts from complaint data.
- [x] Show recent complaint activity and a complaint status overview chart.
- [x] Provide a quick action to submit a new complaint.

## Complaint submission
- [x] Collect title, category (Academic, Technical, Infrastructure, Harassment, Electricity, Water, Other), detailed description, location, and priority (Low, Medium, High, Critical).
- [x] Allow selection of supporting images or documents and show them as mock attachment metadata.
- [x] Validate input, provide helpful errors and success feedback, and generate a unique complaint ID on submit.

## User complaint list and details
- [x] Display complaint ID, title, category, submission date, priority, status, and a details action.
- [x] Support search, category and status filtering, date sorting, and pagination.
- [x] Show complaint ID, title, description, attachments, submission date, assigned administrator, current status, status history, administrator comments, and a reply/comment form.
- [x] Support Submitted, Under Review, In Progress, Resolved, and Rejected statuses.

## Admin dashboard and complaint operations
- [x] Show total, new, pending, resolved, and critical-priority complaints; monthly statistics; category analytics; and recent submissions.
- [x] Allow administrators to view all users' complaints and search by ID or title.
- [x] Filter admin complaints by status, category, and priority; open details; assign staff; change status and priority; add internal notes; and send user responses.
- [x] Allow marking complaints resolved or rejected, with appropriate confirmation and feedback.

## Analytics and reports
- [x] Provide a monthly complaints bar chart, category pie chart, and resolution-trend line chart.
- [x] Display average complaint resolution time and complaint resolution percentage from complaint data.
- [x] Export analytics/report data as CSV.

## Notifications, profile, and preferences
- [x] Provide in-app notifications for successful submission, status changes, administrator responses, and resolution; display unread count.
- [x] Support notification read/unread behavior.
- [x] Provide user profile management and mock change-password flow.
- [x] Provide dark/light mode toggle and logout functionality.

## Application shell, accessibility, and responsive behavior
- [x] Provide User sidebar entries for Dashboard, Submit Complaint, My Complaints, Notifications, Profile, and Logout.
- [x] Provide Admin sidebar entries for Dashboard, All Complaints, Manage Complaints, Analytics & Reports, Notifications, User Management, Settings, and Logout.
- [x] Support navigation between pages, desktop/tablet/mobile layouts, and mobile-friendly navigation.
- [x] Use professional toast notifications, loading states, empty states, form validation, and confirmation dialogs for important actions.
- [x] Use reusable components, realistic sample data, API-ready typed architecture, and complaint statistics derived from data.

## Mock-data and runtime foundation
- [x] Persist demo complaints, activity, notifications, and preferences via browser localStorage behind a typed data-service layer; authenticate users through Supabase Auth.
- [x] Include a route manifest for all application pages and launch the managed preview on the configured port.
- [x] Keep complaint records frontend-only; real identity and password recovery are handled by Supabase Auth, with no Supabase complaint database or server-side attachment uploads.

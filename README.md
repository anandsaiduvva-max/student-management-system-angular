# Student Management System

A responsive **Angular frontend** for managing student records at a training institute. The application is designed to support student registration, record management and quick searching without requiring a backend.

## Key Features

- Dashboard with total student count
- Add and view student details
- Search by name, email or course
- Edit and delete student records with confirmation
- Form validation and clear feedback messages
- Responsive interface with Angular routing

## Tech Stack

**Angular | TypeScript | HTML | CSS | Angular Forms | Angular Router**

Student data is managed through an Angular service using an in-memory array. Data is normally reset when the browser is refreshed.

## Getting Started

**Prerequisites:** Node.js, npm and Angular CLI.

From the project directory, run:

```bash
npm install
ng serve -o
```

Open **http://localhost:4200/** if the browser does not launch automatically.

## Project Structure

- `models/student.ts` – Student data interface
- `services/student.service.ts` – Student CRUD and search logic
- `components/dashboard/` – Dashboard overview
- `components/student-form/` – Add and edit form
- `components/student-list/` – Student list and actions
- `app.routes.ts` – Application navigation

Paths above are relative to `src/app/`; filenames may vary by Angular version.

## Testing and Submission

Verify adding, searching, editing, deleting, validation, empty states and responsive layout.

**Submission includes:** GitHub source-code link, screenshots of the student list, form and search results, and a 3–5 minute demonstration if requested.

> **Note:** This README describes the assignment's intended functionality. Confirm implemented features and add your repository link and screenshots before submission.

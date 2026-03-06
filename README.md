# 🏥 Hospital Management System

A comprehensive Vue.js application for hospital management with role-based access control, built using Vue 3 Composition API, Vue Router, and localStorage for data persistence.

## 🚀 Features

### Authentication & Roles
- Simulated authentication with 3 user roles: Admin, Doctor, Receptionist
- Role-based navigation and access control
- Route guards for protected pages

### Patient Management
- Complete CRUD operations for patients
- Search and filter functionality
- Patient status tracking (admitted, outpatient, discharged)
- Link patients to doctors and rooms

### Doctor Management
- Doctor CRUD with specialties
- Availability tracking
- View assigned patients

### Appointment Scheduling
- Schedule appointments with patients and doctors
- Prevent double bookings
- Appointment status management

### Room Management
- Room CRUD with capacity tracking
- Patient room assignments
- Room status monitoring

### Dashboard
- Statistics overview (patients, doctors, appointments, rooms)
- Recent patient activity
- Role-specific dashboards

## 🛠️ Tech Stack

- **Vue 3** with Composition API
- **Vue Router** for navigation
- **Vite** for build tooling
- **localStorage** for data persistence
- **CSS** for styling

## 👥 User Roles & Permissions

### Admin
- Full access to all modules
- User management
- System-wide CRUD operations

### Doctor
- View assigned patients
- Manage patient medical records
- View personal appointments

### Receptionist
- Patient and appointment management
- Room assignments
- Basic patient CRUD

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js (v20.19.0 || >=22.12.0)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Demo Accounts

- **Admin**: email: `admin@hospital.com`, password: `admin`
- **Doctor**: email: `doctor@hospital.com`, password: `doctor`
- **Receptionist**: email: `receptionist@hospital.com`, password: `receptionist`

## 📁 Project Structure

```
src/
├── components/
│   └── Layout.vue          # Main layout with sidebar
├── composables/
│   └── useLocalStorage.js  # localStorage utility
├── stores/
│   ├── users.js            # User authentication store
│   ├── patients.js         # Patient management store
│   ├── doctors.js          # Doctor management store
│   ├── appointments.js     # Appointment scheduling store
│   └── rooms.js            # Room management store
├── views/
│   ├── Login.vue           # Authentication page
│   ├── Dashboard.vue       # Main dashboard
│   ├── Patients.vue        # Patient management
│   ├── PatientDetail.vue   # Patient details
│   ├── Doctors.vue         # Doctor management
│   ├── Appointments.vue    # Appointment management
│   ├── Rooms.vue           # Room management
│   └── Users.vue           # User management (admin only)
├── router/
│   └── index.js            # Route configuration with guards
├── App.vue                 # Root component
└── main.js                 # Application entry point
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Key Concepts Implemented

- **Composition API**: All components use Vue 3's Composition API
- **Reactive Stores**: Custom composables for state management
- **Route Guards**: Authentication and role-based access control
- **Data Relationships**: Simulated database relationships without backend
- **Responsive Design**: Clean, professional UI with role-based navigation

## 📊 Data Persistence

All data is stored in the browser's localStorage, simulating a backend database. The application includes:

- Pre-populated demo data
- Automatic data persistence
- Data relationships through ID references
- No data loss on page refresh

## 🎨 Design Principles

- Clean, professional interface
- Role-based UI customization
- Responsive card-based layouts
- Consistent color scheme and typography
- Intuitive navigation with sidebar

---

Built with ❤️ using Vue.js

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

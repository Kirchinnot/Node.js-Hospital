<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>🏥 Hospital</h2>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-link">
          📊 Dashboard
        </router-link>

        <router-link v-if="hasRole('admin') || hasRole('receptionist')" to="/patients" class="nav-link">
          👥 Patients
        </router-link>

        <router-link v-if="hasRole('admin')" to="/doctors" class="nav-link">
          👨‍⚕️ Doctors
        </router-link>

        <router-link v-if="hasRole('admin') || hasRole('doctor') || hasRole('receptionist')" to="/appointments" class="nav-link">
          📅 Appointments
        </router-link>

        <router-link v-if="hasRole('admin') || hasRole('receptionist')" to="/rooms" class="nav-link">
          🏠 Rooms
        </router-link>

        <router-link v-if="hasRole('admin')" to="/users" class="nav-link">
          👤 Users
        </router-link>
      </nav>
    </aside>

    <div class="main-content">
      <header class="header">
        <div class="user-info">
          <span>Welcome, {{ currentUser?.name }}</span>
          <span class="role-badge">{{ currentUser?.role }}</span>
        </div>
        <button @click="handleLogout" class="logout-btn">Logout</button>
      </header>

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUsers } from '../stores/users.js'

const { currentUser, hasRole, logout } = useUsers()
const router = useRouter()

const handleLogout = () => {
  logout()
  router.push('/login')
}
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 250px;
  background: #2c3e50;
  color: white;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 1.5rem;
  border-bottom: 1px solid #34495e;
}

.sidebar-header h2 {
  margin: 0;
  font-size: 1.2rem;
}

.sidebar-nav {
  flex: 1;
  padding: 1rem 0;
}

.nav-link {
  display: block;
  padding: 0.75rem 1.5rem;
  color: #bdc3c7;
  text-decoration: none;
  transition: all 0.2s;
}

.nav-link:hover {
  background: #34495e;
  color: white;
}

.nav-link.router-link-active {
  background: #3498db;
  color: white;
  border-right: 3px solid #2980b9;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.header {
  background: white;
  padding: 1rem 2rem;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.role-badge {
  background: #007bff;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  text-transform: capitalize;
}

.logout-btn {
  padding: 0.5rem 1rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.logout-btn:hover {
  background: #c82333;
}

.content {
  flex: 1;
  padding: 2rem;
  background: #f8f9fa;
}
</style>
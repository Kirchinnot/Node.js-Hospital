<template>
  <div class="dashboard">
    <div class="stats-grid">
      <div class="stat-card">
        <h3>Total Patients</h3>
        <p class="stat-number">{{ totalPatients }}</p>
      </div>
      <div class="stat-card">
        <h3>Admitted Patients</h3>
        <p class="stat-number">{{ admittedPatients }}</p>
      </div>
      <div class="stat-card">
        <h3>Total Doctors</h3>
        <p class="stat-number">{{ totalDoctors }}</p>
      </div>
      <div class="stat-card">
        <h3>Today's Appointments</h3>
        <p class="stat-number">{{ todaysAppointments }}</p>
      </div>
      <div class="stat-card">
        <h3>Available Rooms</h3>
        <p class="stat-number">{{ availableRooms }}</p>
      </div>
      <div class="stat-card">
        <h3>Occupied Rooms</h3>
        <p class="stat-number">{{ occupiedRooms }}</p>
      </div>
    </div>

    <div class="recent-section">
      <h3>Recent Patients</h3>
      <div class="recent-list">
        <div v-for="patient in recentPatients" :key="patient.id" class="recent-item">
          <div class="patient-info">
            <strong>{{ patient.firstName }} {{ patient.lastName }}</strong>
            <span class="status" :class="patient.status">{{ patient.status }}</span>
          </div>
          <small>{{ formatDate(patient.createdAt) }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePatients } from '../stores/patients.js'
import { useDoctors } from '../stores/doctors.js'
import { useAppointments } from '../stores/appointments.js'
import { useRooms } from '../stores/rooms.js'

const { patients } = usePatients()
const { doctors } = useDoctors()
const { getTodaysAppointments } = useAppointments()
const { rooms } = useRooms()

const totalPatients = computed(() => patients.value.length)
const admittedPatients = computed(() => patients.value.filter(p => p.status === 'admitted').length)
const totalDoctors = computed(() => doctors.value.length)
const todaysAppointments = computed(() => getTodaysAppointments().length)
const availableRooms = computed(() => rooms.value.filter(r => r.status === 'available').length)
const occupiedRooms = computed(() => rooms.value.filter(r => r.status === 'occupied').length)

const recentPatients = computed(() => {
  return [...patients.value]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
})

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}
</script>

<style scoped>
.dashboard {
  padding: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-card h3 {
  margin: 0 0 1rem 0;
  color: #666;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  color: #007bff;
  margin: 0;
}

.recent-section h3 {
  margin-bottom: 1rem;
  color: #333;
}

.recent-list {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.recent-item {
  padding: 1rem;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.recent-item:last-child {
  border-bottom: none;
}

.patient-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.status {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  text-transform: capitalize;
}

.status.admitted {
  background: #dc3545;
  color: white;
}

.status.outpatient {
  background: #28a745;
  color: white;
}

.status.discharged {
  background: #6c757d;
  color: white;
}
</style>
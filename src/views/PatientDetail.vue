<template>
  <div class="patient-detail" v-if="patient">
    <div class="detail-header">
      <h2>{{ patient.firstName }} {{ patient.lastName }}</h2>
      <span class="status" :class="patient.status">{{ patient.status }}</span>
    </div>

    <div class="detail-grid">
      <div class="detail-card">
        <h3>📋 Basic Information</h3>
        <div class="info-grid">
          <div class="info-item">
            <strong>First Name:</strong> {{ patient.firstName }}
          </div>
          <div class="info-item">
            <strong>Last Name:</strong> {{ patient.lastName }}
          </div>
          <div class="info-item">
            <strong>Phone:</strong> {{ patient.phone }}
          </div>
          <div class="info-item">
            <strong>Blood Group:</strong> {{ patient.bloodGroup }}
          </div>
          <div class="info-item">
            <strong>Gender:</strong> {{ patient.gender }}
          </div>
          <div class="info-item">
            <strong>Status:</strong> {{ patient.status }}
          </div>
        </div>
      </div>

      <div class="detail-card">
        <h3>🏥 Medical Information</h3>
        <div class="info-grid">
          <div class="info-item" v-if="patient.doctorId">
            <strong>Doctor:</strong> {{ getDoctorName(patient.doctorId) }}
          </div>
          <div class="info-item" v-if="patient.roomId">
            <strong>Room:</strong> {{ getRoomNumber(patient.roomId) }}
          </div>
          <div class="info-item">
            <strong>Created:</strong> {{ formatDate(patient.createdAt) }}
          </div>
        </div>
      </div>

      <div class="detail-card">
        <h3>📅 Appointments</h3>
        <div v-if="patientAppointments.length === 0" class="no-data">
          No appointments found
        </div>
        <div v-else class="appointments-list">
          <div v-for="appointment in patientAppointments" :key="appointment.id" class="appointment-item">
            <div class="appointment-info">
              <strong>{{ formatDate(appointment.date) }} at {{ appointment.time }}</strong>
              <span class="appointment-status" :class="appointment.status">{{ appointment.status }}</span>
            </div>
            <div class="appointment-doctor">
              Doctor: {{ getDoctorName(appointment.doctorId) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="actions">
      <router-link to="/patients" class="btn btn-secondary">← Back to Patients</router-link>
      <button @click="editPatient" class="btn btn-primary">Edit Patient</button>
    </div>
  </div>
  <div v-else class="loading">
    Loading patient details...
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePatients } from '../stores/patients.js'
import { useDoctors } from '../stores/doctors.js'
import { useRooms } from '../stores/rooms.js'
import { useAppointments } from '../stores/appointments.js'

const route = useRoute()
const { getPatientById } = usePatients()
const { doctors } = useDoctors()
const { rooms } = useRooms()
const { getAppointmentsByPatient } = useAppointments()

const patient = ref(null)

const patientAppointments = computed(() => {
  if (!patient.value) return []
  return getAppointmentsByPatient(patient.value.id)
})

const getDoctorName = (doctorId) => {
  const doctor = doctors.value.find(d => d.id === doctorId)
  return doctor ? doctor.name : 'Unknown'
}

const getRoomNumber = (roomId) => {
  const room = rooms.value.find(r => r.id === roomId)
  return room ? room.number : 'Unknown'
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}

const editPatient = () => {
  // For now, just go back to patients list
  // In a real app, you might open an edit modal or navigate to edit page
  alert('Edit functionality would open here')
}

onMounted(() => {
  const patientId = parseInt(route.params.id)
  patient.value = getPatientById(patientId)
})
</script>

<style scoped>
.patient-detail {
  max-width: 1200px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #eee;
}

.detail-header h2 {
  margin: 0;
}

.status {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  text-transform: capitalize;
  font-weight: 500;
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

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.detail-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.detail-card h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  color: #333;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.5rem;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-item {
  padding: 0.5rem 0;
}

.info-item strong {
  color: #666;
  font-weight: 600;
}

.appointments-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.appointment-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
  border-left: 4px solid #007bff;
}

.appointment-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.appointment-status {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  text-transform: capitalize;
}

.appointment-status.scheduled {
  background: #ffc107;
  color: #212529;
}

.appointment-status.completed {
  background: #28a745;
  color: white;
}

.appointment-status.cancelled {
  background: #dc3545;
  color: white;
}

.no-data {
  text-align: center;
  color: #666;
  font-style: italic;
  padding: 2rem;
}

.actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  font-weight: 500;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.loading {
  text-align: center;
  padding: 4rem;
  font-size: 1.2rem;
  color: #666;
}
</style>
<template>
  <div class="appointments">
    <div class="header">
      <h2>📅 Appointments Management</h2>
      <button @click="showAddModal = true" class="add-btn">+ New Appointment</button>
    </div>

    <div class="appointments-list">
      <div v-for="appointment in appointments" :key="appointment.id" class="appointment-card">
        <div class="appointment-header">
          <div class="appointment-date">
            <strong>{{ formatDate(appointment.date) }}</strong>
            <span>at {{ appointment.time }}</span>
          </div>
          <span class="status" :class="appointment.status">{{ appointment.status }}</span>
        </div>
        <div class="appointment-info">
          <p><strong>Patient:</strong> {{ getPatientName(appointment.patientId) }}</p>
          <p><strong>Doctor:</strong> {{ getDoctorName(appointment.doctorId) }}</p>
        </div>
        <div class="appointment-actions">
          <button @click="editAppointment(appointment)" class="btn btn-secondary">Edit</button>
          <button @click="deleteAppointment(appointment.id)" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showAddModal || editingAppointment" class="modal-overlay" @click="closeModal">
      <div class="modal" @click.stop>
        <h3>{{ editingAppointment ? 'Edit Appointment' : 'New Appointment' }}</h3>
        <form @submit.prevent="saveAppointment" class="appointment-form">
          <div class="form-group">
            <label>Patient</label>
            <select v-model="form.patientId" required>
              <option value="">Select Patient</option>
              <option v-for="patient in patients" :key="patient.id" :value="patient.id">
                {{ patient.firstName }} {{ patient.lastName }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>Doctor</label>
            <select v-model="form.doctorId" required>
              <option value="">Select Doctor</option>
              <option v-for="doctor in availableDoctors" :key="doctor.id" :value="doctor.id">
                {{ doctor.name }} ({{ doctor.speciality }})
              </option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Date</label>
              <input v-model="form.date" type="date" required />
            </div>
            <div class="form-group">
              <label>Time</label>
              <input v-model="form.time" type="time" required />
            </div>
          </div>
          <div class="form-group">
            <label>Status</label>
            <select v-model="form.status" required>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" @click="closeModal" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppointments } from '../stores/appointments.js'
import { usePatients } from '../stores/patients.js'
import { useDoctors } from '../stores/doctors.js'

const { appointments, addAppointment, updateAppointment, deleteAppointment } = useAppointments()
const { patients } = usePatients()
const { getAvailableDoctors } = useDoctors()

const showAddModal = ref(false)
const editingAppointment = ref(null)

const form = ref({
  patientId: '',
  doctorId: '',
  date: '',
  time: '',
  status: 'scheduled'
})

const availableDoctors = computed(() => getAvailableDoctors())

const getPatientName = (patientId) => {
  const patient = patients.value.find(p => p.id === patientId)
  return patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'
}

const getDoctorName = (doctorId) => {
  const doctor = availableDoctors.value.find(d => d.id === doctorId)
  return doctor ? doctor.name : 'Unknown'
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const editAppointment = (appointment) => {
  editingAppointment.value = appointment
  form.value = { ...appointment }
}

const saveAppointment = () => {
  try {
    if (editingAppointment.value) {
      updateAppointment(editingAppointment.value.id, form.value)
    } else {
      addAppointment(form.value)
    }
    closeModal()
  } catch (error) {
    alert(error.message)
  }
}

const closeModal = () => {
  showAddModal.value = false
  editingAppointment.value = null
  form.value = {
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    status: 'scheduled'
  }
}
</script>

<style scoped>
.appointments {
  padding: 2rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.add-btn {
  padding: 0.75rem 1.5rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.appointments-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.appointment-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.appointment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.appointment-date strong {
  display: block;
  font-size: 1.1rem;
  color: #333;
}

.appointment-date span {
  color: #666;
  font-size: 0.9rem;
}

.status {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  text-transform: capitalize;
  font-weight: 500;
}

.status.scheduled {
  background: #ffc107;
  color: #212529;
}

.status.completed {
  background: #28a745;
  color: white;
}

.status.cancelled {
  background: #dc3545;
  color: white;
}

.appointment-info p {
  margin: 0.5rem 0;
  color: #666;
}

.appointment-actions {
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-danger {
  background: #dc3545;
  color: white;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
}

.appointment-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: flex;
  gap: 1rem;
}

.form-group {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-group input, .form-group select {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1rem;
}

.btn-primary {
  background: #007bff;
  color: white;
}
</style>
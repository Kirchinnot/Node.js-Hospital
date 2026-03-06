<template>
  <div class="doctors">
    <div class="header">
      <h2>👨‍⚕️ Doctors Management</h2>
      <button @click="showAddModal = true" class="add-btn">+ Add Doctor</button>
    </div>

    <div class="doctors-grid">
      <div v-for="doctor in doctors" :key="doctor.id" class="doctor-card">
        <div class="doctor-header">
          <h3>{{ doctor.name }}</h3>
          <span class="availability" :class="doctor.available ? 'available' : 'unavailable'">
            {{ doctor.available ? 'Available' : 'Unavailable' }}
          </span>
        </div>
        <div class="doctor-info">
          <p><strong>Speciality:</strong> {{ doctor.speciality }}</p>
          <p><strong>Phone:</strong> {{ doctor.phone }}</p>
          <p><strong>Patients:</strong> {{ getPatientCount(doctor.id) }}</p>
        </div>
        <div class="doctor-actions">
          <button @click="editDoctor(doctor)" class="btn btn-secondary">Edit</button>
          <button @click="deleteDoctor(doctor.id)" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showAddModal || editingDoctor" class="modal-overlay" @click="closeModal">
      <div class="modal" @click.stop>
        <h3>{{ editingDoctor ? 'Edit Doctor' : 'Add New Doctor' }}</h3>
        <form @submit.prevent="saveDoctor" class="doctor-form">
          <div class="form-group">
            <label>Name</label>
            <input v-model="form.name" required />
          </div>
          <div class="form-group">
            <label>Speciality</label>
            <select v-model="form.speciality" required>
              <option value="">Select Speciality</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Pediatrics">Pediatrics</option>
              <option value="Dermatology">Dermatology</option>
              <option value="Psychiatry">Psychiatry</option>
              <option value="Radiology">Radiology</option>
              <option value="Emergency Medicine">Emergency Medicine</option>
            </select>
          </div>
          <div class="form-group">
            <label>Phone</label>
            <input v-model="form.phone" required />
          </div>
          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.available" />
              Available
            </label>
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
import { ref } from 'vue'
import { useDoctors } from '../stores/doctors.js'
import { usePatients } from '../stores/patients.js'

const { doctors, addDoctor, updateDoctor, deleteDoctor } = useDoctors()
const { getPatientsByDoctor } = usePatients()

const showAddModal = ref(false)
const editingDoctor = ref(null)

const form = ref({
  name: '',
  speciality: '',
  phone: '',
  available: true
})

const getPatientCount = (doctorId) => {
  return getPatientsByDoctor(doctorId).length
}

const editDoctor = (doctor) => {
  editingDoctor.value = doctor
  form.value = { ...doctor }
}

const saveDoctor = () => {
  if (editingDoctor.value) {
    updateDoctor(editingDoctor.value.id, form.value)
  } else {
    addDoctor(form.value)
  }
  closeModal()
}

const closeModal = () => {
  showAddModal.value = false
  editingDoctor.value = null
  form.value = {
    name: '',
    speciality: '',
    phone: '',
    available: true
  }
}
</script>

<style scoped>
.doctors {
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

.doctors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.doctor-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.doctor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.doctor-header h3 {
  margin: 0;
}

.availability {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
}

.availability.available {
  background: #28a745;
  color: white;
}

.availability.unavailable {
  background: #dc3545;
  color: white;
}

.doctor-info p {
  margin: 0.5rem 0;
  color: #666;
}

.doctor-actions {
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  flex: 1;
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

.doctor-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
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

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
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
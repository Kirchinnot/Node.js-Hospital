<template>
  <div class="patients">
    <div class="header">
      <h2>👥 Patients Management</h2>
      <button @click="showAddModal = true" class="add-btn">+ Add Patient</button>
    </div>

    <div class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search patients..."
        class="search-input"
      />
      <select v-model="statusFilter" class="filter-select">
        <option value="">All Status</option>
        <option value="admitted">Admitted</option>
        <option value="outpatient">Outpatient</option>
        <option value="discharged">Discharged</option>
      </select>
    </div>

    <div class="patients-grid">
      <div v-for="patient in filteredPatients" :key="patient.id" class="patient-card">
        <div class="patient-header">
          <h3>{{ patient.firstName }} {{ patient.lastName }}</h3>
          <span class="status" :class="patient.status">{{ patient.status }}</span>
        </div>
        <div class="patient-info">
          <p><strong>Phone:</strong> {{ patient.phone }}</p>
          <p><strong>Blood Group:</strong> {{ patient.bloodGroup }}</p>
          <p><strong>Gender:</strong> {{ patient.gender }}</p>
          <p v-if="patient.doctorId"><strong>Doctor:</strong> {{ getDoctorName(patient.doctorId) }}</p>
          <p v-if="patient.roomId"><strong>Room:</strong> {{ getRoomNumber(patient.roomId) }}</p>
        </div>
        <div class="patient-actions">
          <router-link :to="`/patients/${patient.id}`" class="btn btn-primary">View Details</router-link>
          <button @click="editPatient(patient)" class="btn btn-secondary">Edit</button>
          <button @click="deletePatient(patient.id)" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showAddModal || editingPatient" class="modal-overlay" @click="closeModal">
      <div class="modal" @click.stop>
        <h3>{{ editingPatient ? 'Edit Patient' : 'Add New Patient' }}</h3>
        <form @submit.prevent="savePatient" class="patient-form">
          <div class="form-row">
            <div class="form-group">
              <label>First Name</label>
              <input v-model="form.firstName" required />
            </div>
            <div class="form-group">
              <label>Last Name</label>
              <input v-model="form.lastName" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Phone</label>
              <input v-model="form.phone" required />
            </div>
            <div class="form-group">
              <label>Blood Group</label>
              <select v-model="form.bloodGroup" required>
                <option value="">Select</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Gender</label>
              <select v-model="form.gender" required>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Status</label>
              <select v-model="form.status" required>
                <option value="">Select</option>
                <option value="admitted">Admitted</option>
                <option value="outpatient">Outpatient</option>
                <option value="discharged">Discharged</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Doctor</label>
              <select v-model="form.doctorId">
                <option value="">Select Doctor</option>
                <option v-for="doctor in doctors" :key="doctor.id" :value="doctor.id">
                  {{ doctor.name }} ({{ doctor.speciality }})
                </option>
              </select>
            </div>
            <div class="form-group">
              <label>Room</label>
              <select v-model="form.roomId">
                <option value="">Select Room</option>
                <option v-for="room in availableRooms" :key="room.id" :value="room.id">
                  Room {{ room.number }} (Capacity: {{ room.capacity }})
                </option>
              </select>
            </div>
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
import { ref, computed, onMounted } from 'vue'
import { usePatients } from '../stores/patients.js'
import { useDoctors } from '../stores/doctors.js'
import { useRooms } from '../stores/rooms.js'

const { patients, addPatient, updatePatient, deletePatient, searchPatients, filterByStatus } = usePatients()
const { doctors } = useDoctors()
const { getAvailableRooms } = useRooms()

const searchQuery = ref('')
const statusFilter = ref('')
const showAddModal = ref(false)
const editingPatient = ref(null)

const form = ref({
  firstName: '',
  lastName: '',
  phone: '',
  bloodGroup: '',
  gender: '',
  status: '',
  doctorId: '',
  roomId: ''
})

const filteredPatients = computed(() => {
  let result = patients.value

  if (searchQuery.value) {
    result = searchPatients(searchQuery.value)
  }

  if (statusFilter.value) {
    result = result.filter(p => p.status === statusFilter.value)
  }

  return result
})

const availableRooms = computed(() => getAvailableRooms())

const getDoctorName = (doctorId) => {
  const doctor = doctors.value.find(d => d.id === doctorId)
  return doctor ? doctor.name : 'Unknown'
}

const getRoomNumber = (roomId) => {
  const room = availableRooms.value.find(r => r.id === roomId)
  return room ? room.number : 'Unknown'
}

const editPatient = (patient) => {
  editingPatient.value = patient
  form.value = { ...patient }
}

const savePatient = () => {
  if (editingPatient.value) {
    updatePatient(editingPatient.value.id, form.value)
  } else {
    addPatient(form.value)
  }
  closeModal()
}

const closeModal = () => {
  showAddModal.value = false
  editingPatient.value = null
  form.value = {
    firstName: '',
    lastName: '',
    phone: '',
    bloodGroup: '',
    gender: '',
    status: '',
    doctorId: '',
    roomId: ''
  }
}
</script>

<style scoped>
.patients {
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

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-input, .filter-select {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.search-input {
  flex: 1;
}

.patients-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.patient-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.patient-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.patient-header h3 {
  margin: 0;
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

.patient-info p {
  margin: 0.5rem 0;
  color: #666;
}

.patient-actions {
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.btn-primary {
  background: #007bff;
  color: white;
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
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.patient-form {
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
</style>
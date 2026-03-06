<template>
  <div class="rooms">
    <div class="header">
      <h2>🏠 Rooms Management</h2>
      <button @click="showAddModal = true" class="add-btn">+ Add Room</button>
    </div>

    <div class="rooms-grid">
      <div v-for="room in rooms" :key="room.id" class="room-card" :class="room.status">
        <div class="room-header">
          <h3>Room {{ room.number }}</h3>
          <span class="status-badge" :class="room.status">{{ room.status }}</span>
        </div>
        <div class="room-info">
          <p><strong>Capacity:</strong> {{ room.capacity }}</p>
          <p v-if="room.patientId"><strong>Patient:</strong> {{ getPatientName(room.patientId) }}</p>
          <p v-else><strong>Patient:</strong> None</p>
        </div>
        <div class="room-actions">
          <button v-if="room.status === 'available'" @click="assignPatientToRoom(room)" class="btn btn-primary">Assign Patient</button>
          <button v-if="room.status === 'occupied'" @click="dischargePatient(room)" class="btn btn-warning">Discharge</button>
          <button @click="editRoom(room)" class="btn btn-secondary">Edit</button>
          <button @click="deleteRoom(room.id)" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showAddModal || editingRoom" class="modal-overlay" @click="closeModal">
      <div class="modal" @click.stop>
        <h3>{{ editingRoom ? 'Edit Room' : 'Add New Room' }}</h3>
        <form @submit.prevent="saveRoom" class="room-form">
          <div class="form-group">
            <label>Room Number</label>
            <input v-model="form.number" required />
          </div>
          <div class="form-group">
            <label>Capacity</label>
            <input v-model.number="form.capacity" type="number" min="1" required />
          </div>
          <div class="form-group">
            <label>Status</label>
            <select v-model="form.status" required>
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
            </select>
          </div>
          <div v-if="form.status === 'occupied'" class="form-group">
            <label>Patient</label>
            <select v-model="form.patientId">
              <option value="">Select Patient</option>
              <option v-for="patient in admittedPatients" :key="patient.id" :value="patient.id">
                {{ patient.firstName }} {{ patient.lastName }}
              </option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" @click="closeModal" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Assign Patient Modal -->
    <div v-if="assigningRoom" class="modal-overlay" @click="closeAssignModal">
      <div class="modal" @click.stop>
        <h3>Assign Patient to Room {{ assigningRoom.number }}</h3>
        <form @submit.prevent="confirmAssign" class="assign-form">
          <div class="form-group">
            <label>Select Patient</label>
            <select v-model="selectedPatientId" required>
              <option value="">Select Patient</option>
              <option v-for="patient in admittedPatients" :key="patient.id" :value="patient.id">
                {{ patient.firstName }} {{ patient.lastName }}
              </option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" @click="closeAssignModal" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary">Assign</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRooms } from '../stores/rooms.js'
import { usePatients } from '../stores/patients.js'

const { rooms, addRoom, updateRoom, deleteRoom, assignPatient } = useRooms()
const { patients } = usePatients()

const showAddModal = ref(false)
const editingRoom = ref(null)
const assigningRoom = ref(null)
const selectedPatientId = ref('')

const form = ref({
  number: '',
  capacity: 1,
  status: 'available',
  patientId: null
})

const admittedPatients = computed(() => {
  return patients.value.filter(p => p.status === 'admitted')
})

const getPatientName = (patientId) => {
  const patient = patients.value.find(p => p.id === patientId)
  return patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'
}

const editRoom = (room) => {
  editingRoom.value = room
  form.value = { ...room }
}

const saveRoom = () => {
  if (editingRoom.value) {
    updateRoom(editingRoom.value.id, form.value)
  } else {
    addRoom(form.value)
  }
  closeModal()
}

const closeModal = () => {
  showAddModal.value = false
  editingRoom.value = null
  form.value = {
    number: '',
    capacity: 1,
    status: 'available',
    patientId: null
  }
}

const assignPatientToRoom = (room) => {
  assigningRoom.value = room
}

const confirmAssign = () => {
  if (selectedPatientId.value) {
    assignPatient(assigningRoom.value.id, selectedPatientId.value)
    closeAssignModal()
  }
}

const closeAssignModal = () => {
  assigningRoom.value = null
  selectedPatientId.value = ''
}

const dischargePatient = (room) => {
  assignPatient(room.id, null)
}
</script>

<style scoped>
.rooms {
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

.rooms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.room-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #28a745;
}

.room-card.occupied {
  border-left-color: #dc3545;
}

.room-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.room-header h3 {
  margin: 0;
}

.status-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  text-transform: capitalize;
  font-weight: 500;
}

.status-badge.available {
  background: #28a745;
  color: white;
}

.status-badge.occupied {
  background: #dc3545;
  color: white;
}

.room-info p {
  margin: 0.5rem 0;
  color: #666;
}

.room-actions {
  margin-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 0.75rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-warning {
  background: #ffc107;
  color: #212529;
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

.room-form, .assign-form {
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

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1rem;
}
</style>
import { ref, computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const patients = useLocalStorage('patients', [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    gender: 'Male',
    phone: '123-456-7890',
    bloodGroup: 'A+',
    status: 'admitted',
    doctorId: 2,
    roomId: 1,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    gender: 'Female',
    phone: '098-765-4321',
    bloodGroup: 'B-',
    status: 'outpatient',
    doctorId: 2,
    roomId: null,
    createdAt: new Date().toISOString()
  }
])

export function usePatients() {
  const addPatient = (patient) => {
    patient.id = Date.now()
    patient.createdAt = new Date().toISOString()
    patients.value.push(patient)
  }

  const updatePatient = (id, updatedPatient) => {
    const index = patients.value.findIndex(p => p.id === id)
    if (index !== -1) {
      patients.value[index] = { ...patients.value[index], ...updatedPatient }
    }
  }

  const deletePatient = (id) => {
    patients.value = patients.value.filter(p => p.id !== id)
  }

  const getPatientById = (id) => {
    return patients.value.find(p => p.id === id)
  }

  const searchPatients = (query) => {
    if (!query) return patients.value
    const lowerQuery = query.toLowerCase()
    return patients.value.filter(p =>
      p.firstName.toLowerCase().includes(lowerQuery) ||
      p.lastName.toLowerCase().includes(lowerQuery) ||
      p.phone.includes(query)
    )
  }

  const filterByStatus = (status) => {
    if (!status) return patients.value
    return patients.value.filter(p => p.status === status)
  }

  const getPatientsByDoctor = (doctorId) => {
    return patients.value.filter(p => p.doctorId === doctorId)
  }

  return {
    patients: computed(() => patients.value),
    addPatient,
    updatePatient,
    deletePatient,
    getPatientById,
    searchPatients,
    filterByStatus,
    getPatientsByDoctor
  }
}
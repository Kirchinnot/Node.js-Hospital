import { ref, computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const doctors = useLocalStorage('doctors', [
  {
    id: 2,
    name: 'Dr. Smith',
    speciality: 'Cardiology',
    phone: '555-1234',
    available: true
  },
  {
    id: 3,
    name: 'Dr. Johnson',
    speciality: 'Neurology',
    phone: '555-5678',
    available: true
  }
])

export function useDoctors() {
  const addDoctor = (doctor) => {
    doctor.id = Date.now()
    doctors.value.push(doctor)
  }

  const updateDoctor = (id, updatedDoctor) => {
    const index = doctors.value.findIndex(d => d.id === id)
    if (index !== -1) {
      doctors.value[index] = { ...doctors.value[index], ...updatedDoctor }
    }
  }

  const deleteDoctor = (id) => {
    doctors.value = doctors.value.filter(d => d.id !== id)
  }

  const getDoctorById = (id) => {
    return doctors.value.find(d => d.id === id)
  }

  const getAvailableDoctors = () => {
    return doctors.value.filter(d => d.available)
  }

  return {
    doctors: computed(() => doctors.value),
    addDoctor,
    updateDoctor,
    deleteDoctor,
    getDoctorById,
    getAvailableDoctors
  }
}
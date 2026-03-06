import { ref, computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const appointments = useLocalStorage('appointments', [
  {
    id: 1,
    patientId: 1,
    doctorId: 2,
    date: '2024-01-15',
    time: '10:00',
    status: 'scheduled'
  }
])

export function useAppointments() {
  const addAppointment = (appointment) => {
    // Check for double booking
    const existing = appointments.value.find(a =>
      a.doctorId === appointment.doctorId &&
      a.date === appointment.date &&
      a.time === appointment.time
    )
    if (existing) {
      throw new Error('Doctor is already booked at this time')
    }
    appointment.id = Date.now()
    appointments.value.push(appointment)
  }

  const updateAppointment = (id, updatedAppointment) => {
    const index = appointments.value.findIndex(a => a.id === id)
    if (index !== -1) {
      appointments.value[index] = { ...appointments.value[index], ...updatedAppointment }
    }
  }

  const deleteAppointment = (id) => {
    appointments.value = appointments.value.filter(a => a.id !== id)
  }

  const getAppointmentById = (id) => {
    return appointments.value.find(a => a.id === id)
  }

  const getAppointmentsByDoctor = (doctorId) => {
    return appointments.value.filter(a => a.doctorId === doctorId)
  }

  const getAppointmentsByPatient = (patientId) => {
    return appointments.value.filter(a => a.patientId === patientId)
  }

  const getTodaysAppointments = () => {
    const today = new Date().toISOString().split('T')[0]
    return appointments.value.filter(a => a.date === today)
  }

  return {
    appointments: computed(() => appointments.value),
    addAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentById,
    getAppointmentsByDoctor,
    getAppointmentsByPatient,
    getTodaysAppointments
  }
}
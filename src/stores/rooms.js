import { ref, computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const rooms = useLocalStorage('rooms', [
  {
    id: 1,
    number: '101',
    capacity: 2,
    status: 'occupied',
    patientId: 1
  },
  {
    id: 2,
    number: '102',
    capacity: 1,
    status: 'available',
    patientId: null
  }
])

export function useRooms() {
  const addRoom = (room) => {
    room.id = Date.now()
    rooms.value.push(room)
  }

  const updateRoom = (id, updatedRoom) => {
    const index = rooms.value.findIndex(r => r.id === id)
    if (index !== -1) {
      rooms.value[index] = { ...rooms.value[index], ...updatedRoom }
    }
  }

  const deleteRoom = (id) => {
    rooms.value = rooms.value.filter(r => r.id !== id)
  }

  const getRoomById = (id) => {
    return rooms.value.find(r => r.id === id)
  }

  const getAvailableRooms = () => {
    return rooms.value.filter(r => r.status === 'available')
  }

  const assignPatient = (roomId, patientId) => {
    const room = rooms.value.find(r => r.id === roomId)
    if (room) {
      room.patientId = patientId
      room.status = patientId ? 'occupied' : 'available'
    }
  }

  return {
    rooms: computed(() => rooms.value),
    addRoom,
    updateRoom,
    deleteRoom,
    getRoomById,
    getAvailableRooms,
    assignPatient
  }
}
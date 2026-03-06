import { ref, computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const users = useLocalStorage('users', [
  { id: 1, email: 'admin@hospital.com', password: 'admin', role: 'admin', name: 'Admin User' },
  { id: 2, email: 'doctor@hospital.com', password: 'doctor', role: 'doctor', name: 'Dr. Smith' },
  { id: 3, email: 'receptionist@hospital.com', password: 'receptionist', role: 'receptionist', name: 'Jane Doe' }
])

const currentUser = useLocalStorage('currentUser', null)

export function useUsers() {
  const login = (email, password) => {
    const user = users.value.find(u => u.email === email && u.password === password)
    if (user) {
      currentUser.value = user
      return true
    }
    return false
  }

  const logout = () => {
    currentUser.value = null
  }

  const isAuthenticated = computed(() => !!currentUser.value)

  const hasRole = (role) => {
    return currentUser.value?.role === role
  }

  const addUser = (user) => {
    user.id = Date.now()
    users.value.push(user)
  }

  const updateUser = (id, updatedUser) => {
    const index = users.value.findIndex(u => u.id === id)
    if (index !== -1) {
      users.value[index] = { ...users.value[index], ...updatedUser }
    }
  }

  const deleteUser = (id) => {
    users.value = users.value.filter(u => u.id !== id)
  }

  return {
    users: computed(() => users.value),
    currentUser: computed(() => currentUser.value),
    login,
    logout,
    isAuthenticated,
    hasRole,
    addUser,
    updateUser,
    deleteUser
  }
}
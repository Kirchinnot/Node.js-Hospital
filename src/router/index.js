import { createRouter, createWebHistory } from 'vue-router'
import { useUsers } from '../stores/users.js'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Layout from '../components/Layout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/',
      component: Layout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/dashboard'
        },
        {
          path: '/dashboard',
          name: 'Dashboard',
          component: Dashboard,
          meta: { requiresAuth: true }
        },
        {
          path: '/patients',
          name: 'Patients',
          component: () => import('../views/Patients.vue'),
          meta: { requiresAuth: true, roles: ['admin', 'receptionist'] }
        },
        {
          path: '/patients/:id',
          name: 'PatientDetail',
          component: () => import('../views/PatientDetail.vue'),
          meta: { requiresAuth: true, roles: ['admin', 'doctor', 'receptionist'] }
        },
        {
          path: '/doctors',
          name: 'Doctors',
          component: () => import('../views/Doctors.vue'),
          meta: { requiresAuth: true, roles: ['admin'] }
        },
        {
          path: '/appointments',
          name: 'Appointments',
          component: () => import('../views/Appointments.vue'),
          meta: { requiresAuth: true, roles: ['admin', 'doctor', 'receptionist'] }
        },
        {
          path: '/rooms',
          name: 'Rooms',
          component: () => import('../views/Rooms.vue'),
          meta: { requiresAuth: true, roles: ['admin', 'receptionist'] }
        },
        {
          path: '/users',
          name: 'Users',
          component: () => import('../views/Users.vue'),
          meta: { requiresAuth: true, roles: ['admin'] }
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/dashboard'
    }
  ],
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null')

  if (to.meta.requiresAuth && !currentUser) {
    next('/login')
  } else if (to.meta.roles && !to.meta.roles.includes(currentUser?.role)) {
    next('/dashboard') // Redirect to dashboard if no permission
  } else {
    next()
  }
})

export default router

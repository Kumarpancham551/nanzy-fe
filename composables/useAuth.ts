// ~/composables/useAuth.ts
import { ref, computed } from 'vue';

interface User {
  _id: string;
  email: string;
  name: string;
  role: 'Candidate' | 'Company'; // Adjust roles as needed
  profileImage: string | null;
}

export const useAuth = () => {
  const user = ref<User | null>(null);

  // Initialize from localStorage
  const initializeUser = () => {
  if (process.client) { // Only run on client-side
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        user.value = JSON.parse(userData);
      } catch (e) {
        console.error("Failed to parse user data", e);
        localStorage.removeItem('user'); // Clear corrupt data
      }
    }
  }
};

  // Check if user is logged in
  const isAuthenticated = computed(() => !!user.value);

  // Check role-specific status
  const isCandidate = computed(() => user.value?.role === 'Candidate');
  const isCompany = computed(() => user.value?.role === 'Company');

  // Login/Logout logic (optional)
  const login = (userData: User) => {
    localStorage.setItem('user', JSON.stringify(userData));
    user.value = userData;
  };

  const logout = () => {
    localStorage.removeItem('user');
    user.value = null;
  };

  // Initialize on composable call
  initializeUser();

  return {
    user,
    isAuthenticated,
    isCandidate,
    isCompany,
    login,
    logout,
  };
};
import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('jee_user') || 'null'),
  token: localStorage.getItem('jee_token') || null,

  setAuth: (user, token) => {
    localStorage.setItem('jee_user', JSON.stringify(user));
    localStorage.setItem('jee_token', token);
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem('jee_user');
    localStorage.removeItem('jee_token');
    set({ user: null, token: null });
  },
}));

export default useAuthStore;

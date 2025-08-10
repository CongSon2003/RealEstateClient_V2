import { create } from 'zustand';

const useStore = create((set) => ({
  token: 0,
  currentUser : null,
  isShowLogin: false,
  setToken: (tokenUser) => set({token : tokenUser}),
  setCurrentUser: (userData) => set({currentUser: userData}),
  setShowLogin: (isShowLogin) => set({isShowLogin})
}));

export default useStore


import { create } from 'zustand';

const useFavoritesStore = create((set, get) => ({
  ids: [],

  addFavorite: (id) => {
    if (!get().ids.includes(id)) {
      set((state) => ({ ids: [...state.ids, id] }));
    }
  },

  removeFavorite: (id) => {
    set((state) => ({
      ids: state.ids.filter((mealId) => mealId !== id),
    }));
  },

  isFavorite: (id) => {
    return get().ids.includes(id);
  },
}));

export default useFavoritesStore;
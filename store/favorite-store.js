import { create } from "zustand";

const useFavoritesStore = create((set, get) => ({
  ids: [],
  addFavorite: (id) =>
    set((state) => ({
      ids: state.ids.includes(id) ? state.ids : [...state.ids, id],
    })),
  removeFavorite: (id) =>
    set((state) => ({
      ids: state.ids.filter((mealId) => mealId !== id),
    })),
  isFavorite: (id) => get().ids.includes(id),
}));

export default useFavoritesStore;

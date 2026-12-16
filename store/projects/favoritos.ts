import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Property } from '@/lib/properties';

interface FavoritesState {
  favorites: Record<string, Property>;
}

const initialState: FavoritesState = {
  favorites: {},
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorites(state, action: PayloadAction<Record<string, Property>>) {
      state.favorites = action.payload;
    },

    toggleFavorite(state, action: PayloadAction<Property>) {
      const listing = action.payload;

      if (state.favorites[listing.id]) {
        delete state.favorites[listing.id];
      } else {
        state.favorites[listing.id] = listing;
      }
    },
  },
});

export const { toggleFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;

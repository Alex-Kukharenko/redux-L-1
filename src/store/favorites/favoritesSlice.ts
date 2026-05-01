import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface FavoritesState {
  readonly data: string[]
}

const initialState: FavoritesState = {
  data: [],
}

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    favoritesSetAll: (state, action: PayloadAction<string[]>) => {
      state.data = action.payload
    },
  },
})

export const { favoritesSetAll } = favoritesSlice.actions
export const favoritesReducer = favoritesSlice.reducer

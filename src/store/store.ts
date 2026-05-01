import { configureStore } from '@reduxjs/toolkit'
import { contactsReducer } from './contacts/contactsSlice'
import { groupReducer } from './groups/groupSlice'
import { favoritesReducer } from './favorites/favoritesSlice'

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    groups: groupReducer,
    favorites: favoritesReducer,
  },
  devTools: true,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

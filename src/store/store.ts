import { createStore, combineReducers } from 'redux'
import { contactsReducer } from './contacts/reducer'
import { groupsReducer } from './groups/reducer'
import { favoritesReducer } from './favorites/reducer'

const rootReducer = combineReducers({
  contacts: contactsReducer,
  groups: groupsReducer,
  favorites: favoritesReducer,
})
const store = createStore(rootReducer)

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch

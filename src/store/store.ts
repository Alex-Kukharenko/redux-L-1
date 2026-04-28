import { createStore, combineReducers, compose, StoreEnhancer } from 'redux'
import { contactsReducer } from './contacts/reducer'
import { groupsReducer } from './groups/reducer'
import { favoritesReducer } from './favorites/reducer'

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose
  }
}

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose

const rootReducer = combineReducers({
  contacts: contactsReducer,
  groups: groupsReducer,
  favorites: favoritesReducer,
})

export const store = createStore(rootReducer, undefined, composeEnhancers() as StoreEnhancer)

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch

import { createStore, combineReducers, compose, StoreEnhancer, applyMiddleware } from 'redux'
import { thunk, ThunkDispatch } from 'redux-thunk'
import { contactsReducer } from './contacts/reducer'
import { groupsReducer } from './groups/reducer'
import { favoritesReducer } from './favorites/reducer'
import { RootAction } from './actions'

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

export const store = createStore(
  rootReducer,
  undefined,
  composeEnhancers(applyMiddleware(thunk)) as StoreEnhancer,
)

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = ThunkDispatch<RootState, void, RootAction>
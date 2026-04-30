import { FAVORITES_SET_ALL } from './actions'
import type { RootAction } from '../actions'

interface FavoritesState {
  readonly data: string[]
}

const initialState: FavoritesState = {
  data: [],
}

export const favoritesReducer = (
  state: FavoritesState = initialState,
  action: RootAction,
): FavoritesState => {
  switch (action.type) {
    case FAVORITES_SET_ALL:
      return {
        ...state,
        data: action.payload,
      }
  
    default:
      return state
  }
}

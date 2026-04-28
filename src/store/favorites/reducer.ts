import { FAVORITES_SET_ALL, FAVORITES_ADD, FAVORITES_REMOVE } from './actions'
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
    case FAVORITES_ADD:
      return {
        ...state,
        data: [...state.data, action.payload],
      }
    case FAVORITES_REMOVE:
      return {
        ...state,
        data: state.data.filter((id) => id !== action.payload),
      }
    default:
      return state
  }
}

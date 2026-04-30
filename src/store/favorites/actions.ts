export const FAVORITES_SET_ALL = 'favorites/setAll'
export const FAVORITES_ADD = 'favorites/add'
export const FAVORITES_REMOVE = 'favorites/remove'

interface FavoritesSetAllAction {
  readonly type: typeof FAVORITES_SET_ALL
  readonly payload: string[]
}



export type FavoritesAction = FavoritesSetAllAction 

export const favoritesSetAll = (ids: string[]): FavoritesSetAllAction => ({
  type: FAVORITES_SET_ALL,
  payload: ids,
})

export const FAVORITES_SET_ALL = 'favorites/setAll'
export const FAVORITES_ADD = 'favorites/add'
export const FAVORITES_REMOVE = 'favorites/remove'

interface FavoritesSetAllAction {
  readonly type: typeof FAVORITES_SET_ALL
  readonly payload: string[]
}

interface FavoritesAddAction {
  readonly type: typeof FAVORITES_ADD
  readonly payload: string
}

interface FavoritesRemoveAction {
  readonly type: typeof FAVORITES_REMOVE
  payload: string
}

export type FavoritesAction = FavoritesSetAllAction | FavoritesAddAction | FavoritesRemoveAction

export const favoritesSetAll = (ids: string[]): FavoritesSetAllAction => ({
  type: FAVORITES_SET_ALL,
  payload: ids,
})

export const favoritesAdd = (id: string): FavoritesAddAction => ({
  type: FAVORITES_ADD,
  payload: id,
})

export const favoritesRemove = (id: string): FavoritesRemoveAction => ({
  type: FAVORITES_REMOVE,
  payload: id,
})

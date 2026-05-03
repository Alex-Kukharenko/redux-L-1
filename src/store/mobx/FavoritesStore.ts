import { makeAutoObservable } from 'mobx'

export const favoritesStore = makeAutoObservable({
  data: [] as string[],
  setAll(ids: string[]) {
    favoritesStore.data = ids
  },
})

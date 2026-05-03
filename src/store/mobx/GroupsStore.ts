import { makeAutoObservable } from 'mobx'
import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'
import { isSuccessResponse } from 'src/types/response'
import type { Response } from 'src/types/response'
import { api } from 'src/api/api'

export const groupsStore = makeAutoObservable({
  data: [] as GroupContactsDto[],
  loading: false,
  error: null as string | null,

  *fetchGroups() {
    groupsStore.loading = true
    groupsStore.error = null

    const result: Response<GroupContactsDto[]> = yield api.getGroups()

    if (isSuccessResponse(result)) {
      groupsStore.data = result.data
    } else {
      groupsStore.error = result.error ?? 'Ошибка загрузки групп'
    }

    groupsStore.loading = false
  },
})

import { makeAutoObservable } from 'mobx'
import type { ContactDto } from 'src/types/dto/ContactDto'
import { isSuccessResponse } from 'src/types/response'
import type { Response } from 'src/types/response'
import { api } from 'src/api/api'

export const contactsStore = makeAutoObservable({
  data: [] as ContactDto[],
  loading: false,
  error: null as string | null,

  *fetchContacts() {
    contactsStore.loading = true
    contactsStore.error = null

    const result: Response<ContactDto[]> = yield api.getContacts()

    if (isSuccessResponse(result)) {
      contactsStore.data = result.data
    } else {
      contactsStore.error = result.error ?? 'Ошибка загрузки контактов'
    }

    contactsStore.loading = false
  },
})

import type { ContactDto } from 'src/types/dto/ContactDto'
import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'
import type { Response } from 'src/types/response'

const BASE_URL = 'https://fs.gcfiles.net/fileservice/file/download/a/177331'

class Api {
  private async fetch<T>(url: string, config?: RequestInit): Promise<Response<T>> {
    try {
      const response = await fetch(`${BASE_URL}${url}`, {
        ...config,
        headers: {
          'content-type': 'application/json',
          ...config?.headers,
        },
      })

      if (!response.ok) {
        return {
          success: false,
          error: `Ошибка сервера: ${response.status}`,
        }
      }

      const data: T = await response.json()

      return {
        success: true,
        data,
      }
    } catch (e) {
      return {
        success: false,
        error: 'Ошибка сети',
      }
    }
  }

  async getContacts(): Promise<Response<ContactDto[]>> {
    return this.fetch('/sc/280/h/3f9021c6ea91fc0306ceb0e9c2f2e56c.json')
  }

  async getGroups(): Promise<Response<GroupContactsDto[]>> {
    return this.fetch('/sc/398/h/e6c614d4c59fd9b546fb5abdfb456dd5.json')
  }
}

export const api = new Api()

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ContactDto } from 'src/types/dto/ContactDto'
import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'

const BASE_URL = 'https://fs.gcfiles.net/fileservice/file/download/a/177331'
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    getContacts: builder.query<ContactDto[], void>({
      query: () => '/sc/280/h/3f9021c6ea91fc0306ceb0e9c2f2e56c.json',
    }),

    getGroups: builder.query<GroupContactsDto[], void>({
      query: () => '/sc/398/h/e6c614d4c59fd9b546fb5abdfb456dd5.json',
    }),
  }),
})
// RTK Query автоматически генерирует хуки для каждого endpoint
export const { useGetContactsQuery, useGetGroupsQuery } = apiSlice

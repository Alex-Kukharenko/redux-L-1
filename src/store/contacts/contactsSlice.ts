import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { ContactDto } from 'src/types/dto/ContactDto'
import { fetchContactsApi } from 'src/__data__/api'

export interface ContactsState {
  readonly data: ContactDto[]
  readonly loading: boolean
  readonly error: string | null
}

const initialState: ContactsState = {
  data: [],
  loading: false,
  error: null,
}

export const fetchContacts = createAsyncThunk('contacts/fetchAll', async () => {
  const contacts = await fetchContactsApi()
  return contacts
})

export const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchContacts.fulfilled, (state, action: PayloadAction<ContactDto[]>) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchContacts.rejected, (state) => {
        state.loading = false
        state.error = 'Ошибка загрузки контактов'
      })
  },
})

export const contactsReducer = contactsSlice.reducer

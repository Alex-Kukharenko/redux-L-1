import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { ContactDto } from 'src/types/dto/ContactDto'

export interface ContactsState {
  readonly data: ContactDto[]
}

const initialState: ContactsState = {
  data: [],
}

export const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    contactsSetAll: (state, action: PayloadAction<ContactDto[]>) => {
      state.data = action.payload
    },
  },
})

export const { contactsSetAll } = contactsSlice.actions
export const contactsReducer = contactsSlice.reducer

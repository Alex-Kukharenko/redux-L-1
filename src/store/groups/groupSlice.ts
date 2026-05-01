import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'

export interface GroupState {
  readonly data: GroupContactsDto[]
}

export const initialState: GroupState = {
  data: [],
}

export const groupSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {
    groupsSetAll: (state, action: PayloadAction<GroupContactsDto[]>) => {
      state.data = action.payload
    },
  },
})

export const { groupsSetAll } = groupSlice.actions
export const groupReducer = groupSlice.reducer

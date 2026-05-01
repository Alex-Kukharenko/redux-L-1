import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'
import { fetchGroupsApi } from 'src/__data__/api'

export interface GroupState {
  readonly data: GroupContactsDto[]
  readonly loading: boolean
  readonly error: string | null
}

export const initialState: GroupState = {
  data: [],
  loading: false,
  error: null,
}

export const fetchGroup = createAsyncThunk('group/fetchAll', async () => {
  const groups = await fetchGroupsApi()
  return groups
})

export const groupSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGroup.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchGroup.fulfilled, (state, action: PayloadAction<GroupContactsDto[]>) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchGroup.rejected, (state) => {
        state.loading = false
        state.error = 'Ошибка загрузки групп'
      })
  },
})

export const groupReducer = groupSlice.reducer

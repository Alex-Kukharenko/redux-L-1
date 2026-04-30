import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'
import { GROUP_SET_ALL, GROUPS_SET_LOADING, GROUPS_SET_ERROR } from './actions'
import type { RootAction } from '../actions'
export interface GroupsState {
  readonly data: GroupContactsDto[]
  readonly loading: boolean
  readonly error: string | null
}

const initialState: GroupsState = {
  data: [],
  loading: false,
  error: null
}

export const groupsReducer = (
  state: GroupsState = initialState,
  action: RootAction,
): GroupsState => {
  switch (action.type) {
    case GROUP_SET_ALL:
      return {
        ...state,
        data: action.payload,
      }
    case GROUPS_SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      }
    case GROUPS_SET_ERROR:
      return {
        ...state,
        error: action.payload,
      }
    default:
      return state
  }
}

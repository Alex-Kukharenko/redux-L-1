import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'
import { GROUP_SET_ALL } from './actions'
import type { RootAction } from '../actions'
export interface GroupsState {
  readonly data: GroupContactsDto[]
}

const initialState: GroupsState = {
  data: [],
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
    default:
      return state
  }
}

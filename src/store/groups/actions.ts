import { type } from 'os';
import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'

export const GROUP_SET_ALL = 'groups/setAll'
export const GROUPS_SET_LOADING = 'groups/setLoading';
export const GROUPS_SET_ERROR = 'groups/setError';

interface GroupSetAllAction {
  readonly type: typeof GROUP_SET_ALL
  readonly payload: GroupContactsDto[]
}

interface GroupSetLoadingAction {
  readonly type: typeof GROUPS_SET_LOADING
  readonly payload: boolean
}

interface GroupSetErrorAction {
  readonly type: typeof GROUPS_SET_ERROR
  readonly payload: string | null
}


export type GroupsAction = 
| GroupSetAllAction 
| GroupSetLoadingAction 
| GroupSetErrorAction

export const groupsSetAll = (groups: GroupContactsDto[]): GroupSetAllAction => ({
  type: GROUP_SET_ALL,
  payload: groups,
})

export const groupSetLoading = (loading: boolean): GroupSetLoadingAction  => ({
  type: GROUPS_SET_LOADING,
  payload: loading
})

export const groupSetError = (error: string | null): GroupSetErrorAction => ({
  type: GROUPS_SET_ERROR,
  payload: error
})
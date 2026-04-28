import type { GroupContactsDto } from 'src/types/dto/GroupContactsDto'

export const GROUP_SET_ALL = 'groups/setAll'

interface GroupSetAllAction {
  readonly type: typeof GROUP_SET_ALL
  readonly payload: GroupContactsDto[]
}

export type GroupsAction = GroupSetAllAction

export const groupsSetAll = (groups: GroupContactsDto[]): GroupSetAllAction => ({
  type: GROUP_SET_ALL,
  payload: groups,
})

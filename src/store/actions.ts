import type { ContactsAction } from './contacts/actions'
import type { GroupsAction } from './groups/actions'
import type { FavoritesAction } from './favorites/actions'

export type RootAction = ContactsAction | GroupsAction | FavoritesAction

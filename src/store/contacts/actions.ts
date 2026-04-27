import type { ContactDto } from 'src/types/dto/ContactDto'
export const CONTACTS_SET_ALL = 'contacts/setAll'

interface ContactsSetAllAction {
  readonly type: typeof CONTACTS_SET_ALL
  readonly payload: ContactDto[]
}

export type ContactsAction = ContactsSetAllAction

export const ContactsSetAll = (contacts: ContactDto[]): ContactsSetAllAction => ({
  type: CONTACTS_SET_ALL,
  payload: contacts,
})

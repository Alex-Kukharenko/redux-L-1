import type { ContactDto } from 'src/types/dto/ContactDto'
export const CONTACTS_SET_ALL = 'contacts/setAll'
export const CONTACTS_SET_LOADING = 'contacts/setLoading';
export const CONTACTS_SET_ERROR = 'contacts/setError';

interface ContactsSetAllAction {
  readonly type: typeof CONTACTS_SET_ALL
  readonly payload: ContactDto[]
}

interface ContactsSetLoadingAction {
  readonly type: typeof CONTACTS_SET_LOADING
  readonly payload: boolean
}

interface ContactsSetErrorAction {
 readonly type: typeof CONTACTS_SET_ERROR
 readonly payload: string | null
}

export type ContactsAction = ContactsSetAllAction | ContactsSetLoadingAction | ContactsSetErrorAction

export const contactsSetAll = (contacts: ContactDto[]): ContactsSetAllAction => ({
  type: CONTACTS_SET_ALL,
  payload: contacts,
})

export const contactsSetLoading = (loading: boolean): ContactsSetLoadingAction => ({
  type: CONTACTS_SET_LOADING,
  payload: loading
})

export const contactsSetError = (error: string | null): ContactsSetErrorAction => ({
    type: CONTACTS_SET_ERROR,
    payload: error
})
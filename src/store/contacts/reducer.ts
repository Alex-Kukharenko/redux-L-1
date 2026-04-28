import type { ContactDto } from 'src/types/dto/ContactDto'
import { CONTACTS_SET_ALL } from './actions'
import type { RootAction } from '../actions'

export interface ContactsState {
  readonly data: ContactDto[]
}

const InitialState: ContactsState = {
  data: [],
}

export const contactsReducer = (state: ContactsState = InitialState, action: RootAction) => {
  switch (action.type) {
    case CONTACTS_SET_ALL:
      return {
        ...state,
        data: action.payload,
      }
    default:
      return state
  }
}

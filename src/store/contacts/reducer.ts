import type { ContactDto } from 'src/types/dto/ContactDto'
import { CONTACTS_SET_ALL, CONTACTS_SET_LOADING, CONTACTS_SET_ERROR } from './actions'
import type { RootAction } from '../actions'

export interface ContactsState {
  readonly data: ContactDto[],
  readonly loading: boolean,
  readonly error: string | null
}

const InitialState: ContactsState = {
  data: [],
  loading: false,
  error: null
}

export const contactsReducer = (state: ContactsState = InitialState, action: RootAction) => {
  switch (action.type) {
    case CONTACTS_SET_ALL:
      return {
        ...state,
        data: action.payload,
      }
      case CONTACTS_SET_LOADING: 
      return {
        ...state,
        loading: action.payload
      }
      case CONTACTS_SET_ERROR: 
      return {
        ...state,
        error: action.payload
      }
    default:
      return state
  }
}

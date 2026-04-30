import { fetchContactsApi } from "src/__data__/api";
import {
  contactsSetAll,
  contactsSetLoading,
  contactsSetError
} from './actions';
import { AppDispatch } from "../store";

export const fetchContacts = () => async (dispatch: AppDispatch) => {
    try {
        dispatch(contactsSetLoading(true))
        const contacts = await fetchContactsApi()
        dispatch(contactsSetAll(contacts))
    } catch (error) {
        dispatch(contactsSetError('Ошибка загрузки контактов'))
    } finally {
        dispatch(contactsSetLoading(false))
    }
}
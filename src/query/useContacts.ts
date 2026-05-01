import { useQuery } from '@tanstack/react-query'
import { fetchContactsApi } from 'src/__data__/api'

// уникальный ключ запроса — TanStack Query использует его для кэширования
// если два компонента запрашивают один ключ — запрос выполнится только один раз
const CONTACTS_QUERY_KEY = ['contacts'] as const

export const useContacts = () => {
  return useQuery({
    queryKey: CONTACTS_QUERY_KEY,
    // функция которая делает запрос
    // TanStack Query вызывает её автоматически при монтировании компонента
    queryFn: fetchContactsApi,
    // данные считаются свежими 5 минут — повторного запроса не будет
    staleTime: 5 * 60 * 1000,
  })
}

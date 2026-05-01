import { useQuery } from '@tanstack/react-query'
import { fetchGroupsApi } from 'src/__data__/api'

const GROUPS_QUERY_KEY = ['groups'] as const

export const useGroups = () => {
  return useQuery({
    queryKey: GROUPS_QUERY_KEY,
    queryFn: fetchGroupsApi,
    staleTime: 5 * 60 * 1000,
  })
}

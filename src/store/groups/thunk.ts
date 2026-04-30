import type { AppDispatch } from "../store";
import { fetchGroupsApi } from "src/__data__/api";
import { groupsSetAll, groupSetLoading, groupSetError } from "./actions";

export const fetchGroup = () => async (dispatch: AppDispatch) => {
    try {
        dispatch(groupSetLoading(true))
        const groups = await fetchGroupsApi()
        dispatch(groupsSetAll(groups))
    } catch (error) {
    dispatch(groupSetError("Ошибка загрузки группы"))        
    } finally {
        dispatch(groupSetLoading(false))
    }
}
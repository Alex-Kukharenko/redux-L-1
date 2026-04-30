
import { assert } from "console";
import { DATA_CONTACT, DATA_GROUP_CONTACT } from "./index";
import type { ContactDto } from "src/types/dto/ContactDto";
import type { GroupContactsDto } from "src/types/dto/GroupContactsDto";

const DELAY = 1500

const delay = (ms:number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms))

export const fetchContactsApi = async ():Promise<ContactDto[]> => {
    await delay(DELAY)
    return DATA_CONTACT
}

export const fetchGroupsApi  = async (): Promise<GroupContactsDto[]> => {
    await delay(DELAY)
    return DATA_GROUP_CONTACT
}
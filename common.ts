
import { AsyncLocalStorage } from "node:async_hooks";
import { IUser } from "./models/userModel";

type ContextType = {
    currentUser: IUser
}

export const asyncLocalStorage = new AsyncLocalStorage<ContextType>();
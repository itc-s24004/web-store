import { db } from "../db";
import { models } from "./type";

export const edit = {
    getAll(): Promise<models["edit"][]> {
        return db.user.findMany({
            where: {
                isAdmin: true
            },
            select: {
                id: true,
                langId: true,

                isAdmin: true,
                lockTime: true
            }
        })
    }
}
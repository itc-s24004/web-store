import { db } from "../db";
import { models } from "./type";

export const model = {
    gets(gte: Date): Promise<models["min"][]> {
        return db.user.findMany({
            where: {
                lockTime: {
                    gte
                }
            },
            select: {
                id: true,
                langId: true,

                lockTime: true
            }
        })
    }
}
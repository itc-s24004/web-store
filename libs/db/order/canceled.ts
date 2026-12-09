import { db } from "../db"
import { models } from "./type"

export const model = {
    gets(userId: string, gte: Date): Promise<models["min"][]> {
        return db.order.findMany({
            where: {
                userId,
                isCanceled: true,
                requestedAt: {
                    gte
                }
            },
            orderBy: {
                requestedAt: "asc"
            },
            select: {
                id: true,
                isCanceled: true,
                isReceived: true,
                isReady: true,
                requestedAt: true
            }
        })
    }
}
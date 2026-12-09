import { db } from "../db"
import { models } from "./type"

export const model = {
    gets(): Promise<models["model"][]> {
        return db.storePost.findMany({
            where: {
                top: {
                    isNot: null
                }
            },
            select: {
                id: true,
                title: true,
                body: true,
                img: {
                    select: {
                        url: true
                    }
                },
                langMaps: {
                    select: {
                        langId: true,
                        title: true,
                        body: true
                    }
                }
            }
        })
    }
}
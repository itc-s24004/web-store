import { AppDB_Types } from ".."
import { db } from "../db"

export const model = {
    gets(productId: string): Promise<AppDB_Types["storePost"]["model"][]> {
        return db.storePost.findMany({
            where: {
                componentProducts: {
                    some: {
                        productId
                    }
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
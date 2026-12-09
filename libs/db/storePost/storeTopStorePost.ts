import { db } from "../db";
import { models } from "./type";

export const model = {
    gets(storeId: string): Promise<models["model"][]> {
        return db.storePost.findMany({
            where: {
                storeTop: {
                    some: {
                        storeId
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
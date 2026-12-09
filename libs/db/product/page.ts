import { db } from "../db";
import { models } from "./type";

export const model = {
    get(page: number, limit: number, includeNext = false): Promise<models["model"][]> {
        return db.product.findMany({
            skip: (page - 1) * limit,
            take: limit + Number(includeNext),
            orderBy: {
                id: "desc"
            },
            select: {
                id: true,
                name: true,
                description: true,
                price: true,
                stock: true,
                isStockAccurate: true,
                img: {
                    select: {
                        url: true
                    }
                },
                langMaps: {
                    select: {
                        name: true,
                        description: true,
                        langId: true
                    }
                }
            }
        })
    }
}
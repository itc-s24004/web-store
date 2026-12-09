import { db } from "../db"
import { models } from "./type"


export const model = {
    gets(): Promise<models["model"][]> {
        return db.topProduct.findMany({
            select: {
                id: true,

                product: {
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
                }
            }
        })
    }
}

export async function add(productId: string): Promise<{ id: string }> {
    return db.topProduct.create({
        data: {
            productId
        },
        select: {
            id: true
        }
    })
}

export async function remove(id: string): Promise<{ id: string }> {
    return db.topProduct.delete({
        where: {
            id
        },
        select: {
            id: true
        }
    })
}





export type { models } from "./type"
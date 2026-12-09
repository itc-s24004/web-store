import { db } from "../db"
import { models } from "./type"

export const model = {
    gets(): Promise<models["model"][]> {
        return db.topProductGroup.findMany({
            select: {
                id: true,
                productGroup: {
                    select: {
                        id: true,
                        name: true,
                        img: {
                            select: {
                                url: true
                            }
                        },
                        langMaps: {
                            select: {
                                name: true,
                                langId: true
                            }
                        }
                    }
                }
            }
        })
    }
}

export async function add(productGroupId: string): Promise<{ id: string }> {
    return db.topProductGroup.create({
        data: {
            productGroupId
        },
        select: {
            id: true
        }
    })
}

export async function remove(id: string): Promise<{ id: string }> {
    return db.topProductGroup.delete({
        where: {
            id
        },
        select: {
            id: true
        }
    })
}

export type { models } from "./type"
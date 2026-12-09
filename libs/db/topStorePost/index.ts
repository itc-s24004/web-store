import { db } from "../db"
import { models } from "./type"

export const model = {
    gets(): Promise<models["model"][]> {
        return db.topStorePost.findMany({
            select: {
                id: true,

                storePost: {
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
                }
            }
        })
    }
}

export async function add(storePostId: string): Promise<{ id: string }> {
    return db.topStorePost.create({
        data: {
            storePostId
        },
        select: {
            id: true
        }
    })
}

export async function remove(id: string): Promise<{ id: string }> {
    return db.topStorePost.delete({
        where: {
            id
        },
        select: {
            id: true
        }
    })
}



export type { models } from "./type"
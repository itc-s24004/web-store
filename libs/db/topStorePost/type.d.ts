import { Prisma } from "@/libs/generated/prisma/client";

type Model = Prisma.TopStorePostGetPayload<{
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
}>




export type models = {
    model: Model
}
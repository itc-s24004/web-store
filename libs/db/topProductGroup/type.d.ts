import { Prisma } from "@/libs/generated/prisma/client";

type Model = Prisma.TopProductGroupGetPayload<{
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
}>


export type models = {
    model: Model
}
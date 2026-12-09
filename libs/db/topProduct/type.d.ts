import { Prisma } from "@/libs/generated/prisma/client";

type Model = Prisma.TopProductGetPayload<{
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
}>


export type models = {
    model: Model
}
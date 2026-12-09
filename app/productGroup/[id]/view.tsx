"use client"

import { AppDB_Types } from "@/libs/db";
import { Field } from "@/libs/element/field";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { Loading } from "@/libs/element/loading";
import { View_Card_Product } from "@/libs/element/view/card/product";
import { Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, use } from "react";

type PageView_Props = {
    productGroup: AppDB_Types["productGroup"]["detail"]
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>
}

export function PageView({ productGroup, user }: PageView_Props) {
    return (
        <AppLayout title={"ガイカレまつり"} detail={"商品グループ"} navigation={<AppNavigation />} user={user}>
            <div className="mx-auto flex w-full flex-col gap-6 p-5 pb-10">
                <section className="overflow-hidden rounded-3xl border border-(--container-background-sub)/60 bg-(--container-background) shadow-sm">
                    {productGroup.img && (
                        <div className="relative aspect-16/7 max-h-80 w-full overflow-hidden bg-(--container-background-sub)">
                            <Image
                                src={productGroup.img.url}
                                alt={productGroup.name}
                                className="object-cover w-full"
                                width={1200}
                                height={525}
                            />
                        </div>
                    )}
                    <div className="p-5 sm:p-6">
                        <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme)">PRODUCT GROUP</p>
                        <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{productGroup.name}</h2>
                        <Link
                            href={`/store/${productGroup.store.id}`}
                            className="mt-3 flex w-fit items-center gap-2 rounded-full border border-(--container-background-sub)/40 bg-(--background) px-3 py-2 text-sm font-bold text-(--text-color-sub) transition-colors hover:border-(--app-theme)/30 hover:text-(--app-theme)"
                        >
                            <Store size={18} />
                            <span>{productGroup.store.name}</span>
                        </Link>
                        <p className="mt-2 text-sm text-(--text-color-sub)">商品 {productGroup.items.length}点</p>
                    </div>
                </section>

                <Field name={"商品"}>
                    {productGroup.items.length === 0 ? (
                        <div className="mt-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-8 text-center text-(--text-color-sub)">
                            この商品グループには商品がありません
                        </div>
                    ) : (
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {productGroup.items.map((item) => (
                                <View_Card_Product key={item.product.id} product={item.product} titleLink={true} />
                            ))}
                        </div>
                    )}
                </Field>
            </div>
        </AppLayout>
    )
}

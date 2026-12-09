"use client";

import { AppDB_Types } from "@/libs/db";
import { Loading } from "@/libs/element/loading";
import { AppLayout } from "@/libs/element/layout";
import { Suspense } from "react";
import { Editor_StorePost } from "./editor.storePost";
import { Editor_ProductGroup } from "./editor.productGroup";
import { Editor_Product } from "./editor.product";
import { AdminNavigation } from "../navigation";
import { Editor_Language } from "./editor.language";

type Props = {
    topStorePosts: Promise<AppDB_Types["topStorePost"]["model"][]>,
    topProductGroups: Promise<AppDB_Types["topProductGroup"]["model"][]>,
    topProducts: Promise<AppDB_Types["topProduct"]["model"][]>,
    storePosts: Promise<AppDB_Types["storePost"]["model"][]>,
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>,
    products: Promise<AppDB_Types["product"]["model"][]>,
    languages: Promise<AppDB_Types["language"]["model"][]>
}

export function PageView(props: Props) {
    return (
        <AppLayout title="トップページ編集" navigation={<AdminNavigation />}>
            <Suspense>
                <Editor {...props} />
            </Suspense>
        </AppLayout>
    )
}

function Editor(props: Props) {
    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4">
            <Suspense fallback={<Loading />}>
                <Editor_StorePost
                    topStorePosts={props.topStorePosts}
                    storePosts={props.storePosts}
                />
            </Suspense>
            <Suspense fallback={<Loading />}>
                <Editor_ProductGroup
                    topProductGroups={props.topProductGroups}
                    productGroups={props.productGroups}
                />
            </Suspense>
            <Suspense fallback={<Loading />}>
                <Editor_Product
                    topProducts={props.topProducts}
                    products={props.products}
                />
            </Suspense>
            <Editor_Language languages={props.languages} />
        </div>
    )
}

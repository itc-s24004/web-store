"use client";

import { AppDB_Types } from "@/libs/db";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { Loading } from "@/libs/element/loading";
import { View_StoreFrontHeader } from "@/libs/element/view/header/storeFront";
import { View_Card_StorePost } from "@/libs/element/view/card/storePost";
import Link from "next/link";
import { Suspense, use } from "react";

type Props = {
    store: AppDB_Types["store"]["detail"];
    storePosts: Promise<AppDB_Types["storePost"]["model"][]>;
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>;
};

export function PageView({ store, storePosts, user }: Props) {
    return (
        <AppLayout
            title="ガイカレまつり"
            detail={`${store.name}の投稿`}
            user={user}
            navigation={<AppNavigation />}
        >
            <View_StoreFrontHeader store={store} />

            <Suspense fallback={<Loading />}>
                <StorePostList storePosts={storePosts} />
            </Suspense>
        </AppLayout>
    );
}

type StorePostListProps = {
    storePosts: Promise<AppDB_Types["storePost"]["model"][]>;
};

function StorePostList({ storePosts }: StorePostListProps) {
    const posts = use(storePosts);

    if (posts.length === 0) {
        return (
            <p className="rounded-2xl border border-dashed border-(--container-background-sub) p-10 text-center text-(--text-color-sub)">
                投稿はまだありません
            </p>
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {posts.map((post) => (
                <Link
                    key={post.id}
                    href={`/post/${post.id}`}
                    className="group transition-transform hover:-translate-y-0.5"
                >
                    <View_Card_StorePost storePost={post} />
                </Link>
            ))}
        </div>
    );
}
"use client";

import { AppDB_Types } from "@/libs/db";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { Loading } from "@/libs/element/loading";
import { Price } from "@/libs/element/price";
import { Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, use } from "react";

type Props = {
    storePost: Promise<AppDB_Types["storePost"]["detail"] | null>,
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>
}

export function PageView({ storePost, user }: Props) {
    return (
        <AppLayout title="ガイカレまつり" detail="投稿詳細" user={user} navigation={<AppNavigation />}>
            <Suspense fallback={<Loading />}>
                <StorePostView storePost={storePost} />
            </Suspense>
        </AppLayout>
    );
}

type PromiseStorePostView_Props = {
    storePost: Promise<AppDB_Types["storePost"]["detail"] | null>,
}

export function StorePostView({ storePost }: PromiseStorePostView_Props) {
    const post = use(storePost);

    if (!post) {
        return <p className="py-12 text-center text-(--text-color-sub)">投稿が見つかりません</p>;
    }

    return (
        <article className="overflow-hidden rounded-3xl border border-(--container-background-sub)/40 bg-(--background) shadow-sm">
            {post.img && (
                <div className="p-2 sm:p-4">
                    <Image
                        src={post.img.url}
                        width={1200}
                        height={675}
                        preload
                        alt={post.title}
                        className="mx-auto max-h-[560px] w-full object-contain"
                    />
                </div>
            )}

            <div className="p-5 sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme)">POST</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-(--app-theme-sub) sm:text-4xl">
                    {post.title}
                </h1>
                <Link
                    href={`/store/${post.store.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 font-bold text-(--text-color-sub) transition-colors hover:text-(--app-theme)"
                >
                    <Store className="size-4" aria-hidden="true" />
                    店舗ページ: {post.store.name}
                </Link>
                <div className="mt-6 whitespace-pre-wrap break-words leading-8 text-(--text-color-sub)">
                    {post.body}
                </div>
            </div>

            {post.componentProducts.length > 0 && (
                <section className="border-t border-(--container-background-sub)/40 p-5 sm:p-8">
                    <h2 className="text-xl font-bold text-(--app-theme-sub)">商品</h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {post.componentProducts.map(({ id, product }) => (
                            <Link
                                key={id}
                                href={`/product/${product.id}`}
                                className="flex gap-4 rounded-2xl border border-(--container-background-sub)/50 bg-(--background) p-3 transition-colors hover:border-(--app-theme)/50"
                            >
                                {product.img && (
                                    <Image
                                        src={product.img.url}
                                        width={112}
                                        height={112}
                                        alt={product.name}
                                        className="size-24 shrink-0 rounded-xl object-cover"
                                    />
                                )}
                                <span className="flex min-w-0 flex-col justify-center">
                                    <span className="font-bold">{product.name}</span>
                                    {product.description && (
                                        <span className="mt-1 line-clamp-2 text-sm text-(--text-color-sub)">
                                            {product.description}
                                        </span>
                                    )}
                                    <Price className="mt-2 text-lg font-bold text-(--app-theme)">
                                        {String(product.price)}
                                    </Price>
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {post.componentProductGroups.length > 0 && (
                <section className="border-t border-(--container-background-sub)/40 p-5 sm:p-8">
                    <h2 className="text-xl font-bold text-(--app-theme-sub)">商品グループ</h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {post.componentProductGroups.map(({ id, productGroup }) => (
                            <Link
                                key={id}
                                href={`/productGroup/${productGroup.id}`}
                                className="flex items-center gap-4 rounded-2xl border border-(--container-background-sub)/50 bg-(--background) p-3 transition-colors hover:border-(--app-theme)/50"
                            >
                                {productGroup.img && (
                                    <Image
                                        src={productGroup.img.url}
                                        width={96}
                                        height={96}
                                        alt={productGroup.name}
                                        className="size-20 shrink-0 rounded-xl object-cover"
                                    />
                                )}
                                <span className="font-bold">{productGroup.name}</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {post.componentStores.length > 0 && (
                <section className="border-t border-(--container-background-sub)/40 p-5 sm:p-8">
                    <h2 className="text-xl font-bold text-(--app-theme-sub)">店舗</h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {post.componentStores.map(({ id, store }) => (
                            <Link
                                key={id}
                                href={`/store/${store.id}`}
                                className="flex items-center gap-4 rounded-2xl border border-(--container-background-sub)/50 bg-(--background) p-3 transition-colors hover:border-(--app-theme)/50"
                            >
                                {store.img && (
                                    <Image
                                        src={store.img.url}
                                        width={96}
                                        height={96}
                                        alt={store.name}
                                        className="size-20 shrink-0 rounded-xl object-cover"
                                    />
                                )}
                                <span className="min-w-0">
                                    <span className="block font-bold">{store.name}</span>
                                    {store.description && (
                                        <span className="mt-1 line-clamp-2 block text-sm text-(--text-color-sub)">
                                            {store.description}
                                        </span>
                                    )}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

        </article>
    );
}
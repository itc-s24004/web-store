"use client"

import { AppDB_Types } from "@/libs/db";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { Loading } from "@/libs/element/loading";
import { Price } from "@/libs/element/price";
import Image from "next/image";
import Link from "next/link";
import { Suspense, use } from "react";

type Props = {
    page: number,
    pageSize: number,
    products: Promise<AppDB_Types["product"]["model"][]>,
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>
}

export function PageView({ page, pageSize, products, user }: Props) {
    return (
        <AppLayout
            title="ガイカレまつり"
            detail="商品一覧"
            navigation={<AppNavigation />}
            user={user}
        >
            <div className="mx-auto flex w-full flex-col gap-6 p-5 pb-10 text-(--text-color)">
                <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme)">PRODUCTS</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight">商品一覧</h2>
                </div>
                <Suspense fallback={<Loading />}>
                    <Products page={page} pageSize={pageSize} products={products} />
                </Suspense>
            </div>
        </AppLayout>
    );
}

function Products({ page, pageSize, products }: {
    page: number,
    pageSize: number,
    products: Promise<AppDB_Types["product"]["model"][]>
}) {
    const fetchedProducts = use(products);
    const hasNextPage = fetchedProducts.length > pageSize;
    const data = fetchedProducts.slice(0, pageSize);

    return (
        <section>
            {data.length === 0 ? (
                <div className="rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) py-16 text-center text-(--text-color-sub)">
                    商品はまだありません
                </div>
            ) : (
                <>
                    <p className="mb-4 text-right text-sm text-(--text-color-sub)">{data.length}件</p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {data.map((product) => (
                            <Link
                                key={product.id}
                                href={`/product/${product.id}`}
                                className="group overflow-hidden rounded-2xl border border-(--container-background-sub)/50 bg-(--container-background) shadow-sm transition-all hover:-translate-y-0.5 hover:border-(--app-theme)/40 hover:shadow-md"
                            >
                                <div className="relative aspect-square overflow-hidden bg-(--container-background-sub)">
                                    {product.img ? (
                                        <Image
                                            src={product.img.url}
                                            alt={product.name}
                                            width={600}
                                            height={600}
                                            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                    ) : (
                                        <div className="flex size-full items-center justify-center text-sm text-(--text-color-sub)">
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <div className="flex min-h-36 flex-col p-4">
                                    <h3 className="line-clamp-2 text-lg font-bold">{product.name}</h3>
                                    {product.description && (
                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-(--text-color-sub)">
                                            {product.description}
                                        </p>
                                    )}
                                    <div className="mt-auto flex items-end justify-between pt-3">
                                        <Price className="text-xl font-bold text-(--app-theme)">
                                            {product.price}
                                        </Price>
                                        {product.isStockAccurate && (
                                            <span className={[
                                                "rounded-full px-2.5 py-1 text-xs font-bold",
                                                product.stock > 0
                                                    ? "bg-(--app-theme)/10 text-(--app-theme)"
                                                    : "bg-red-500/10 text-red-600"
                                            ].join(" ")}>
                                                {product.stock > 0 ? `在庫 ${product.stock}` : "売り切れ"}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </>
            )}
            <nav aria-label="ページネーション" className="mt-6 flex items-center justify-center gap-4">
                {page > 1 && (
                    <Link
                        href={`/product?page=${page - 1}`}
                        className="rounded-lg border border-(--container-background-sub)/50 px-4 py-2 font-bold hover:border-(--app-theme)/40"
                    >
                        前へ
                    </Link>
                )}
                <span className="text-sm text-(--text-color-sub)">{page}ページ</span>
                {hasNextPage && (
                    <Link
                        href={`/product?page=${page + 1}`}
                        className="rounded-lg border border-(--container-background-sub)/50 px-4 py-2 font-bold hover:border-(--app-theme)/40"
                    >
                        次へ
                    </Link>
                )}
            </nav>
        </section>
    );
}
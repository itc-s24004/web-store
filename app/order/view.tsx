"use client"


import { API_Client } from "@/app/api/app/client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { useAPI } from "@/libs/element/state/useAPI";
import { Store } from "lucide-react";
import Image from "next/image";
import { Suspense, use } from "react";
import Link from "next/link";
import { Loading } from "@/libs/element/loading";
import { Price } from "@/libs/element/price";
import { AppLabel_Primary, AppLabel_Secondary, AppLabel_Success, AppLabel_Warning } from "@/libs/element/label";
import { Popup } from "@/libs/element/popup";
import { useRouter } from "next/navigation";
import { useState } from "react";

type PageView_Props = {
    orders: Promise<AppDB_Types["order"]["model"][]>
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ orders }: PageView_Props) {
    
    return (
        <AppLayout title={"ガイカレまつり"} detail={"ORDER"} navigation={<AppNavigation />}>
            <Suspense fallback={<Loading />}>
                <Orders orders={orders} />
            </Suspense>
        </AppLayout>
    )
}




type Orders_Props = {
    orders: Promise<AppDB_Types["order"]["model"][]>
}

function Orders({ orders }: Orders_Props) {
    const data = use(orders);
    
    return (
        <div className="grid gap-3 lg:grid-cols-2">
            {
                data.map((order) => (
                    <Order key={order.id} order={order} />
                ))
            }
        </div>
    )
}




type Order_Props = {
    order: AppDB_Types["order"]["model"]
}

function Order({ order }: Order_Props) {
    const router = useRouter();
    const [error, setError] = useState<string>();
    const [showCancelPopup, setShowCancelPopup] = useState(false);
    const cancel = useAPI(async () => {
        setError(undefined);
        const response = await API_Client.order.cancel(order.id);
        if (!response?.body.success) {
            setError("注文をキャンセルできませんでした。");
            return;
        }
        setShowCancelPopup(false);
        router.refresh();
    });
    const totalPrice = order.cartItems.reduce((acc, item) => acc + item.product.price * item.count, 0);
    
    return (
        <article
            className="flex flex-col gap-3 rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) p-4 shadow-sm"
        >
            <div className="flex flex-col gap-1 border-b border-(--container-background-sub)/60 pb-3">
                <div className="flex justify-between gap-2">
                    <h3 className="text-xl font-bold leading-tight text-(--text-color)">
                        #{order.index}
                    </h3>
                    <p className="text-right text-xs text-(--text-color-sub)">
                        {new Date(order.requestedAt).toLocaleString()}
                    </p>
                </div>
                <div>
                    {
                        order.isCanceled ?
                        <AppLabel_Secondary>キャンセル済み</AppLabel_Secondary> :
                        order.isReceived ?
                        <AppLabel_Success>受取済み</AppLabel_Success> :
                        order.isReady ?
                        <AppLabel_Primary>準備完了</AppLabel_Primary> :
                        <AppLabel_Warning>準備中</AppLabel_Warning>
                    }
                </div>
                <div className="flex shrink-0 justify-between gap-1">
                    <Link href={`/store/${order.store.id}`} className="inline-flex items-center gap-1.5 font-bold text-(--text-color-sub) transition-colors hover:text-(--app-theme)">
                        <Store className="size-4" /> {order.store.name}
                    </Link>
                    <div className="text-lg font-bold">
                        <Price>{totalPrice}</Price>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                {
                    order.cartItems.map((item, i) => (
                        <CartItem key={i} cartItem={item} />
                    ))
                }
            </div>
            {!order.isCanceled && !order.isReady && !order.isReceived && (
                <div className="border-t border-(--container-background-sub)/60 pt-3">
                    {error && <p className="mb-2 text-sm text-(--error)" role="alert">{error}</p>}
                    <Button
                        type="button"
                        disabled={cancel.waiting}
                        onClick={() => setShowCancelPopup(true)}
                        className="w-full rounded-xl border border-(--error)/40 px-4 py-2.5 font-bold text-(--error) disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {cancel.waiting ? "キャンセル中..." : "注文をキャンセル"}
                    </Button>
                </div>
            )}
            <Popup
                hidden={!showCancelPopup}
                className="z-50"
                role="dialog"
                aria-modal="true"
                aria-labelledby={`cancel-order-${order.id}`}
            >
                <div className="w-full max-w-sm rounded-2xl bg-(--container-background) p-5 text-(--text-color) shadow-xl">
                    <h2 id={`cancel-order-${order.id}`} className="text-lg font-bold">注文をキャンセルしますか？</h2>
                    <p className="mt-2 text-sm text-(--text-color-sub)">キャンセルすると、この注文はキャンセル済みになります。</p>
                    {error && <p className="mt-3 text-sm text-(--error)" role="alert">{error}</p>}
                    <div className="mt-5 flex gap-3">
                        <Button
                            type="button"
                            disabled={cancel.waiting}
                            onClick={() => setShowCancelPopup(false)}
                            className="flex-1 rounded-xl border border-(--container-background-sub) px-4 py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            戻る
                        </Button>
                        <Button
                            type="button"
                            disabled={cancel.waiting}
                            onClick={() => cancel.request()}
                            className="flex-1 rounded-xl bg-(--error) px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {cancel.waiting ? "キャンセル中..." : "キャンセルする"}
                        </Button>
                    </div>
                </div>
            </Popup>
        </article>
    )
}



type CartItem_Props = {
    cartItem: AppDB_Types["cartItem"]["model"]
}

function CartItem({ cartItem }: CartItem_Props) {
    return (
        <article
            className="flex gap-3 rounded-2xl border border-(--container-background-sub)/60 p-3"
        >
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-(--container-background-sub)">
                {
                    cartItem.product.img &&
                    <Image
                        src={cartItem.product.img?.url}
                        alt={cartItem.product.name}
                        width={100}
                        height={100}
                        className="object-cover size-full"
                    />
                }
            </div>
            <div className="flex flex-1 items-center justify-between gap-3">
                <div>
                    <h3 className="font-bold">{cartItem.product.name}</h3>
                    <p className="mt-1 text-sm text-(--text-color-sub)">数量：{cartItem.count}点</p>
                </div>
            </div>
        </article>
    )
}
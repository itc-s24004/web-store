"use client";


import { API_Client } from "@/app/api/app/client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { Popup } from "@/libs/element/popup";
import { useAPI } from "@/libs/element/state/useAPI";
import { CheckCircle2, Clock3, PackageCheck, ReceiptText, XCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";


type PageView_Props = {
    order: AppDB_Types["order"]["model"]
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView({ order }: PageView_Props) {
    const router = useRouter();
    const [error, setError] = useState<string>();
    const [showCancelPopup, setShowCancelPopup] = useState(false);
    const cancel = useAPI(async () => {
        setError(undefined);
        const response = await API_Client.order.cancel(order.id);
        if (!response?.body.success) {
            setError("注文をキャンセルできませんでした。時間をおいて再度お試しください。");
            return;
        }
        setShowCancelPopup(false);
        router.refresh();
    });
    const total = order.cartItems.reduce((sum, item) => sum + item.product.price * item.count, 0);
    const status = order.isCanceled
        ? { label: "キャンセル済み", icon: <XCircle size={16} aria-hidden="true" />, className: "bg-(--error)/12 text-(--error)" }
        : order.isReceived
            ? { label: "受け取り済み", icon: <CheckCircle2 size={16} aria-hidden="true" />, className: "bg-(--success)/12 text-(--success)" }
            : order.isReady
                ? { label: "準備完了", icon: <PackageCheck size={16} aria-hidden="true" />, className: "bg-(--app-theme)/12 text-(--app-theme)" }
                : { label: "準備中", icon: <Clock3 size={16} aria-hidden="true" />, className: "bg-(--app-theme-sub)/10 text-(--app-theme-sub)" };

    return (
        <AppLayout title="ガイカレまつり" detail="ORDER" navigation={<AppNavigation />}>
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 py-5">
                        <Link href="/order" className="w-fit text-sm font-semibold text-(--app-theme) hover:underline">
                            ← 注文履歴に戻る
                        </Link>

                        <section className="overflow-hidden rounded-2xl border border-(--container-background-sub)/70 bg-(--container-background) shadow-sm">
                            <div className="flex items-start justify-between gap-3 border-b border-(--container-background-sub)/60 px-4 py-5 sm:px-5">
                                <div>
                                    <p className="text-xs font-bold tracking-[0.18em] text-(--text-color-sub)">ORDER DETAIL</p>
                                    <h1 className="mt-1 text-2xl font-bold tracking-tight text-(--text-color)">注文 #{order.index}</h1>
                                </div>
                                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${status.className}`}>
                                    {status.icon}
                                    {status.label}
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 px-4 py-4 sm:px-5">
                                <div>
                                    <p className="text-xs text-(--text-color-sub)">注文日時</p>
                                    <time dateTime={new Date(order.requestedAt).toISOString()} className="mt-1 block text-sm font-semibold text-(--text-color)">
                                        {new Date(order.requestedAt).toLocaleString("ja-JP")}
                                    </time>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-(--text-color-sub)">商品数</p>
                                    <p className="mt-1 text-sm font-semibold text-(--text-color)">{order.cartItems.reduce((sum, item) => sum + item.count, 0)}点</p>
                                </div>
                            </div>
                        </section>

                        <section className="overflow-hidden rounded-2xl border border-(--container-background-sub)/70 bg-(--container-background) shadow-sm">
                            <div className="flex items-center gap-2 border-b border-(--container-background-sub)/60 px-4 py-4 sm:px-5">
                                <ReceiptText size={18} className="text-(--app-theme)" aria-hidden="true" />
                                <h2 className="font-bold text-(--text-color)">注文内容</h2>
                            </div>
                            <div className="flex flex-col gap-3 bg-(--background) p-4 sm:px-5">
                                {order.cartItems.map((item) => {
                                    const subtotal = item.product.price * item.count;
                                    return (
                                        <div key={item.id} className="flex items-center gap-3 rounded-xl bg-(--container-background) p-3">
                                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-(--container-background-sub)">
                                                <Image src={item.product.img?.url ?? "/picture.png"} alt={item.product.name} fill sizes="64px" className="object-cover" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="font-bold text-(--text-color)">{item.product.name}</p>
                                                <p className="mt-1 text-sm text-(--text-color-sub)">¥{item.product.price.toLocaleString("ja-JP")} × {item.count}</p>
                                            </div>
                                            <p className="shrink-0 text-sm font-bold text-(--text-color)">¥{subtotal.toLocaleString("ja-JP")}</p>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="flex items-center justify-between border-t border-(--container-background-sub)/60 px-4 py-4 sm:px-5">
                                <span className="font-semibold text-(--text-color-sub)">合計金額</span>
                                <span className="text-2xl font-bold text-(--app-theme)">¥{total.toLocaleString("ja-JP")}</span>
                            </div>
                        </section>

                        {!order.isCanceled && !order.isReady && !order.isReceived && (
                            <section className="rounded-2xl border border-(--error)/20 bg-(--container-background) p-4 shadow-sm">
                                {error && <p className="mb-3 text-sm text-(--error)" role="alert">{error}</p>}
                                <Button
                                    type="button"
                                    disabled={cancel.waiting}
                                    onClick={() => setShowCancelPopup(true)}
                                    className="w-full rounded-xl border border-(--error)/40 px-4 py-3 font-bold text-(--error) transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {cancel.waiting ? "キャンセル中..." : "注文をキャンセル"}
                                </Button>
                            </section>
                        )}
            </div>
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
        </AppLayout>
    )
}
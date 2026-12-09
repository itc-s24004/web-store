"use client";

import { API_Client } from "@/app/api/app/client";
import { Button } from "@/libs/element/button";
import type { AppDB_Types } from "@/libs/db";
import { AppLayout } from "@/libs/element/layout"
import { Loading } from "@/libs/element/loading";
import { useAPI } from "@/libs/element/state/useAPI";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, use, useState } from "react";
import { AdminNavigation } from "../../navigation";

type Props = {
    user: AppDB_Types["user"]["model"],
    orders: Promise<AppDB_Types["order"]["min"][]>
}

export function PageView({ user, orders }: Props) {
    const router = useRouter();
    const [error, setError] = useState<string>();
    const unlock = useAPI(async () => {
        const response = await API_Client.adminUser.unlock(user.id);
        if (!response?.body.success) {
            setError("ユーザーのロック解除に失敗しました。時間をおいて再度お試しください。");
            throw new Error("Failed to unlock user");
        }

        router.push("/admin/user");
        router.refresh();
    });

    return (
        <AppLayout title={"ガイカレまつり"} navigation={<AdminNavigation />}>
            <div className="grid gap-4 py-4 lg:grid-cols-2">
                <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <h2 className="mb-3 text-base font-semibold text-gray-900">ユーザー詳細</h2>
                    <dl className="mb-4 flex flex-col gap-2 text-sm">
                        <div>
                            <dt className="font-medium text-gray-700">ユーザーID</dt>
                            <dd className="break-all text-gray-900">{user.id}</dd>
                        </div>
                        <div>
                            <dt className="font-medium text-gray-700">言語ID</dt>
                            <dd className="text-gray-900">{user.langId ?? "Default"}</dd>
                        </div>
                    </dl>
                    {error && <p className="mb-3 text-sm text-red-700" role="alert">{error}</p>}
                    <div className="flex flex-wrap gap-3">
                        <Button
                            className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={unlock.waiting}
                            onClick={() => unlock.request()}
                        >
                            {unlock.waiting ? "解除中..." : "ロック解除"}
                        </Button>
                        <Link
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            href="/admin/user"
                        >
                            一覧に戻る
                        </Link>
                    </div>
                </section>
                <Suspense fallback={<Loading className="rounded-lg border border-gray-200 bg-white shadow-sm" />}>
                    <OrdersView orders={orders} />
                </Suspense>
            </div>
        </AppLayout>
    )
}




function OrdersView({ orders }: { orders: Promise<AppDB_Types["order"]["min"][]> }) {
    const data = use(orders);

    return (
        <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-base font-semibold text-gray-900">
                キャンセル履歴（{data.length}件）
            </h2>
            {data.length === 0 ? (
                <p className="text-sm text-gray-600">キャンセル履歴はありません。</p>
            ) : (
                <ul className="flex flex-col gap-3">
                    {data.map((order) => (
                        <li key={order.id} className="rounded-md border border-gray-200 p-3">
                            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="break-all font-medium text-gray-900">注文ID: {order.id}</h3>
                                <time
                                    className="text-sm text-gray-600"
                                    dateTime={order.requestedAt.toISOString()}
                                >
                                    注文日時: {new Date(order.requestedAt).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}
                                </time>
                            </div>
                            <p className="text-sm text-gray-700">
                                キャンセル済み
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
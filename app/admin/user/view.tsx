"use client";

import type { AppDB_Types } from "@/libs/db"
import { API_Client } from "@/app/api/app/client";
import { AppLayout } from "@/libs/element/layout"
import { Button } from "@/libs/element/button";
import Link from "next/link";
import { Suspense, use, useState } from "react";
import { Loading } from "@/libs/element/loading";
import { useAPI } from "@/libs/element/state/useAPI";
import { useRouter } from "next/navigation";
import { AdminNavigation } from "../navigation";

type Props = {
    users: Promise<AppDB_Types["user"]["min"][]>,
    adminUsers: Promise<AppDB_Types["user"]["edit"][]>
}

export function PageView({ users, adminUsers }: Props) {

    return (
        <AppLayout title={"ガイカレまつり"} navigation={<AdminNavigation />}>
            <Suspense fallback={<Loading />}>
                <View users={users} adminUsers={adminUsers} />
            </Suspense>
        </AppLayout>
    )
}

function View({ users, adminUsers }: Props) {
    const data = use(users);
    const admins = use(adminUsers);
    const router = useRouter();
    const [userId, setUserId] = useState("");
    const [error, setError] = useState<string>();
    const updateAdmin = useAPI(async (targetUserId: string, isAdmin: boolean) => {
        setError(undefined);
        const response = await API_Client.adminUser.setAdmin(targetUserId, isAdmin);
        if (!response?.body.success) {
            setError("管理者権限の更新に失敗しました。時間をおいて再度お試しください。");
            throw new Error("Failed to update administrator permission");
        }

        setUserId("");
        router.refresh();
    });

    return (
        <div className="flex flex-col gap-4">
            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="mb-3 text-base font-semibold text-gray-900">管理者権限</h2>
                <form
                    className="mb-4 flex flex-wrap items-end gap-3"
                    onSubmit={(event) => {
                        event.preventDefault();
                        const trimmedUserId = userId.trim();
                        if (trimmedUserId) updateAdmin.request(trimmedUserId, true);
                    }}
                >
                    <label className="flex min-w-56 flex-1 flex-col gap-1 text-sm font-medium text-gray-700">
                        管理者に追加するユーザーID
                        <input
                            className="rounded-md border border-gray-300 px-3 py-2 font-normal text-gray-900"
                            value={userId}
                            onChange={(event) => setUserId(event.target.value)}
                            required
                        />
                    </label>
                    <Button
                        className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={updateAdmin.waiting}
                    >
                        {updateAdmin.waiting ? "更新中..." : "管理者に追加"}
                    </Button>
                </form>
                {error && <p className="mb-3 text-sm text-red-700" role="alert">{error}</p>}
                {admins.length === 0 ? (
                    <p className="text-sm text-gray-600">管理者はいません。</p>
                ) : (
                    <ul className="flex flex-col gap-2">
                        {admins.map((admin) => (
                            <li key={admin.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gray-200 p-3">
                                <span className="break-all text-sm font-medium text-gray-900">{admin.id}</span>
                                <Button
                                    className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                                    disabled={updateAdmin.waiting}
                                    onClick={() => updateAdmin.request(admin.id, false)}
                                >
                                    管理者から解除
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="mb-3 text-base font-semibold text-gray-900">ロック中のユーザー</h2>
                {data.length === 0 ? (
                    <p className="text-sm text-gray-600">現在ロック中のユーザーはいません。</p>
                ) : (
                    <ul className="flex flex-col gap-3">
                        {data.map((user) => (
                            <li key={user.id}>
                                <Link
                                    className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gray-200 p-3 transition-colors hover:border-gray-300 hover:bg-gray-50"
                                    href={`/admin/user/${user.id}`}
                                >
                                    <div className="min-w-0">
                                        <p className="break-all font-medium text-gray-900">{user.id}</p>
                                        <p className="text-sm text-gray-600">言語ID: {user.langId ?? "Default"}</p>
                                        <p className="text-sm text-gray-600">
                                            ロック期限: {user.lockTime.toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}
                                        </p>
                                    </div>
                                    <span className="text-sm text-gray-600">詳細を見る</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}
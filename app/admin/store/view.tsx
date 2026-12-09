"use client";

import { AppLayout } from "@/libs/element/layout"
import { AdminNavigation } from "../navigation"
import { AppDB_Types } from "@/libs/db"
import { Suspense, use, useState } from "react"
import { Loading } from "@/libs/element/loading"
import { API_Client } from "@/app/api/app/client"
import { useAPI } from "@/libs/element/state/useAPI"
import { Button } from "@/libs/element/button"
import { Plus, Store, Trash2 } from "lucide-react"
import Link from "next/link"

type Props = {
    stores: Promise<AppDB_Types["store"]["edit"][]>
}

export function PageView({ stores }: Props) {

    
    return (
        <AppLayout title={"ガイカレまつり"} navigation={<AdminNavigation />}>
            <Suspense fallback={<Loading />}>
                <Editor stores={stores} />
            </Suspense>
        </AppLayout>
    )
}



function Editor({ stores }: Props) {
    const [data, setData] = useState(use(stores));
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const add = useAPI(async () => {
        if (!name.trim() || !description.trim()) return;

        const res = await API_Client.store.add({
            name: name.trim(),
            description: description.trim()
        });
        if (res?.body.success) {
            const store = res.body.data;
            setData((prev) => [
                store,
                ...prev
            ]);
            setName("");
            setDescription("");
        }
    });

    const remove = useAPI(async (storeId: string) => {
        const res = await API_Client.store.remove(storeId);
        if (res?.body.success) {
            setData((prev) => prev.filter((store) => store.id !== storeId));
        }
    });

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4">
            <section className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 shadow-sm sm:p-5">
                <h2 className="text-xl font-bold text-(--app-theme-sub)">店舗を追加</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                        店舗名
                        <input
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            maxLength={50}
                            placeholder="店舗名"
                            className="h-12 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                        説明
                        <input
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            maxLength={200}
                            placeholder="店舗の説明"
                            className="h-12 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                </div>
                <Button
                    type="button"
                    disabled={!name.trim() || !description.trim() || add.waiting}
                    onClick={add.request}
                    className="flex h-11 items-center justify-center gap-2 self-end rounded-lg bg-(--app-theme) px-5 font-bold text-(--app-theme-text) disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Plus size={18} aria-hidden="true" />
                    {add.waiting ? "追加中..." : "追加"}
                </Button>
            </section>

            <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl font-bold">店舗一覧</h2>
                    <span className="flex items-center gap-2 rounded-full bg-(--app-theme-background) px-3 py-1.5 text-sm font-semibold text-(--app-theme-text)">
                        <Store size={16} aria-hidden="true" />
                        {data.length}店舗
                    </span>
                </div>
                {data.length === 0 ? (
                    <p className="rounded-lg border border-(--container-background-sub)/50 bg-(--container-background) p-4 text-sm text-(--text-color-sub)">
                        登録されている店舗はありません。
                    </p>
                ) : (
                    <div className="flex flex-col gap-2">
                        {data.map((store) => (
                            <div
                                key={store.id}
                                className="flex flex-col gap-3 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <Link
                                    href={`/store/${store.id}/staff`}
                                    className="min-w-0 flex-1 transition-opacity hover:opacity-75"
                                >
                                    <p className="font-bold text-(--app-theme-sub)">{store.name}</p>
                                    <p className="mt-1 line-clamp-2 text-sm text-(--text-color-sub)">
                                        {store.description}
                                    </p>
                                </Link>
                                <Button
                                    type="button"
                                    disabled={remove.waiting}
                                    onClick={() => remove.request(store.id)}
                                    className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--error)/25 text-(--error) transition-colors hover:bg-(--error)/5 disabled:cursor-not-allowed disabled:opacity-50"
                                    aria-label={`${store.name}を削除`}
                                >
                                    <Trash2 size={18} aria-hidden="true" />
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}
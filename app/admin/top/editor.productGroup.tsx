"use client";

import { API_Client } from "@/app/api/app/client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { useAPI } from "@/libs/element/state/useAPI";
import { Plus } from "lucide-react";
import { use, useState } from "react";
import { TopList } from "./editor._topList";

type Props = {
    topProductGroups: Promise<AppDB_Types["topProductGroup"]["model"][]>,
    productGroups: Promise<AppDB_Types["productGroup"]["model"][]>
}

export function Editor_ProductGroup({ topProductGroups, productGroups }: Props) {
    const initialTop = use(topProductGroups);
    const candidates = use(productGroups);
    const [data, setData] = useState(initialTop);
    const [selectedId, setSelectedId] = useState("");
    const add = useAPI(async (productGroupId: string) => {
        const res = await API_Client.top.productGroup.add(productGroupId);
        const body = res?.body;
        if (body?.success) {
            const productGroup = candidates.find((item) => item.id === productGroupId);
            if (productGroup) setData((prev) => [...prev, { id: body.data.id, productGroup }]);
            setSelectedId("");
        }
    });
    const remove = useAPI(async (id: string) => {
        const res = await API_Client.top.productGroup.remove(id);
        if (res?.body.success) setData((prev) => prev.filter((item) => item.id !== id));
    });
    const available = candidates.filter((item) => !data.some((top) => top.productGroup.id === item.id));

    return (
        <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold">トップの商品グループ</h2>
            <div className="flex flex-col gap-2 rounded-xl border border-(--container-background-sub)/60 bg-(--container-background) p-3 sm:flex-row">
                <select value={selectedId} onChange={(event) => setSelectedId(event.target.value)} className="h-11 flex-1 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3">
                    <option value="">商品グループを選択</option>
                    {available.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
                <Button onClick={() => selectedId && add.request(selectedId)} disabled={!selectedId || add.waiting} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-(--app-theme) px-4 font-bold text-(--app-theme-text) disabled:opacity-50">
                    <Plus size={18} />
                    {add.waiting ? "追加中..." : "追加"}
                </Button>
            </div>
            <TopList
                items={data.map((item) => ({ id: item.id, name: item.productGroup.name, imageUrl: item.productGroup.img?.url }))}
                onRemove={(id) => remove.request(id)}
                removing={remove.waiting}
            />
        </section>
    )
}

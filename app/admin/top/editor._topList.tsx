"use client";

import { Button } from "@/libs/element/button";
import { Trash2 } from "lucide-react";
import Image from "next/image";

export type TopListItem = {
    id: string,
    name: string,
    imageUrl?: string
}

export function TopList({ items, onRemove, removing }: {
    items: TopListItem[],
    onRemove: (id: string) => void,
    removing: boolean
}) {
    if (items.length === 0) {
        return (
            <p className="rounded-xl border border-dashed border-(--container-background-sub) px-4 py-8 text-center text-sm text-(--text-color-sub)">
                登録されている項目はありません
            </p>
        )
    }

    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
                <article key={item.id} className="flex items-center gap-3 rounded-xl border border-(--container-background-sub)/60 bg-(--container-background) p-3">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-(--container-background-sub)">
                        {item.imageUrl && <Image src={item.imageUrl} alt="" fill sizes="64px" className="object-cover" />}
                    </div>
                    <p className="flex-1 truncate font-bold">{item.name}</p>
                    <Button
                        onClick={() => onRemove(item.id)}
                        disabled={removing}
                        className="flex size-10 items-center justify-center rounded-lg text-(--error) hover:bg-(--error)/10 disabled:opacity-50"
                        aria-label={`${item.name}を削除`}
                    >
                        <Trash2 size={18} />
                    </Button>
                </article>
            ))}
        </div>
    )
}

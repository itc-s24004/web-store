import { AppDB_Types } from "@/libs/db";
import Image from "next/image";

type Props = {
    storePost: AppDB_Types["storePost"]["model"]
}

export function View_Card_StorePost({ storePost }: Props) {
    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-(--container-background-sub)/60 bg-(--container-background) shadow-sm">
            <div className="relative aspect-[16/9] bg-(--container-background-sub)">
                {storePost.img && (
                    <Image
                        src={storePost.img.url}
                        alt={storePost.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                    />
                )}
            </div>
            <div className="flex flex-col p-5">
                <p className="text-xs font-bold tracking-[0.18em] text-(--app-theme)">POST</p>
                <h2 className="mt-2 line-clamp-2 text-xl font-bold text-(--app-theme-sub)">
                    {storePost.title}
                </h2>
                <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-(--text-color-sub)">
                    {storePost.body}
                </p>
            </div>
        </article>
    );
}
import { AppDB_Types } from "@/libs/db"
import Image from "next/image"
import Link from "next/link"

type Props = {
    product: AppDB_Types["product"]["model"],
    titleLink?: boolean
}

export function View_Card_Product({ product, titleLink }: Props) {
    return (
        <article className="group h-full overflow-hidden rounded-2xl border border-(--container-background-sub)/60 bg-(--background) p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-(--app-theme)/30 hover:shadow-md">
            <div className="flex h-full flex-col gap-3">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-(--background-sub)">
                    {product.img?.url && (
                        <Image
                            src={product.img.url}
                            alt={product.name}
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            width={300}
                            height={300}
                        />
                    )}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 px-1 pb-1">
                    <h2 className="line-clamp-2 min-h-12 text-lg font-bold leading-snug tracking-tight text-(--text-color)">
                        {
                            titleLink ?
                            <Link href={`/product/${product.id}`} className="hover:underline">
                                {product.name}
                            </Link> :
                            product.name
                        }
                    </h2>
                    <p className="text-base font-bold text-(--app-theme)">¥{product.price}</p>
                </div>
            </div>
        </article>
    )
}

import { AppDB_Types } from "@/libs/db"
import { genPromiseProps } from "../../type.gen"
import { use } from "react"
import Link from "next/link"
import Image from "next/image"

type Props = {
    store: AppDB_Types["store"]["model"]
}

export const View_StoreHeader = {
    View({ store }: Props) {
        return (
            <div>
                <div>
                    {
                        store?.img &&
                        <div className="w-full h-45">
                            <Image
                                src={store.img.url}
                                width={512}
                                height={512}
                                className="w-full h-full object-cover" alt={""}
                            />
                        </div>
                    }
                    <h2
                        className="text-2xl font-bold text-(--text-color) bg-(--background-sub)"
                    >
                        {store.name}
                    </h2>
                </div>

                <div className="flex justify-center gap-2">
                    <Link href={`/store/${store.id}`}>
                        ホーム
                    </Link>
                    <Link href={`/store/${store.id}/product`}>
                        すべての商品
                    </Link>
                    <Link href={`/store/${store.id}/page`}>
                        記事
                    </Link>
                </div>
            </div>
        )
    },
    PromiseView({ store }: genPromiseProps<Props, "store">) {
        const data = use(store);

        return <View_StoreHeader.View store={data} />
    }
}
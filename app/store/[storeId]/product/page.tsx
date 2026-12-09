import { api_url_param_gen } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";
import { PageView } from "./view";
import { notFound } from "next/navigation";

export const instant = false;

export default async function Page({ params }: api_url_param_gen<"storeId">) {
    await connection();
    const { storeId } = await params;

    const email = await AppAPI.session.getEmail();

    const store = await AppDB.store.model.getCache(storeId);
    if (!store) notFound();
    const user = email ? AppDB.user.email.detailMin.getCache(email) : undefined;
    const products = AppDB.product.store.model.getCache(storeId);


    return <PageView store={store} products={products} user={user} />
}
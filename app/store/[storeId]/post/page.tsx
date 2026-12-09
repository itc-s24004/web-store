import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { PageView } from "./view";

export const instant = false;

export default async function Page({ params }: genNextRequestParams<"storeId">) {
    await connection();

    const { storeId } = await params;
    const email = await AppAPI.session.getEmail();
    const store = await AppDB.store.detail.getCache(storeId);
    if (!store) notFound();

    const user = email ? AppDB.user.email.detailMin.getCache(email) : undefined;
    const storePosts = AppDB.storePost.model.gets(storeId);

    return <PageView store={store} storePosts={storePosts} user={user} />;
}
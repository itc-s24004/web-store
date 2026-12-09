import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";
import { PageView } from "./view";

export const instant = false;

export default async function Page({ params }: genNextRequestParams<"storePostId">) {
    await connection();
    const storePostId = (await params).storePostId;
    const email = await AppAPI.session.getEmail();

    const user = email ? AppDB.user.email.detailMin.getCache(email) : undefined;
    const storePost = AppDB.storePost.detail.get(storePostId);

    return <PageView storePost={storePost} user={user} />;
}
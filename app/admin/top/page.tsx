import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { forbidden, unauthorized } from "next/navigation";
import { connection } from "next/server";
import { PageView } from "./view";
import { AppDB } from "@/libs/db";

export const instant = false;

export default async function Page({}: genNextRequestParams<undefined>) {
    await connection();

    const email = await AppAPI.session.getEmail();
    if (!email) unauthorized();

    const permission = await AppAPI.permission.check(email);
    if (!permission) unauthorized();
    
    const allow = permission.isAdmin;
    if (!allow) forbidden();

    const topStorePosts = AppDB.topStorePost.model.gets();
    const topProductGroups = AppDB.topProductGroup.model.gets();
    const topProducts = AppDB.topProduct.model.gets();
    
    const storePosts = AppDB.storePost.model.getAll();
    const productGroups = AppDB.productGroup.model.getAll();
    const products = AppDB.product.getTop();
    const languages = AppDB.language.getAll();

    return (
        <PageView
            topStorePosts={topStorePosts}
            topProductGroups={topProductGroups}
            topProducts={topProducts}
            storePosts={storePosts}
            productGroups={productGroups}
            products={products}
            languages={languages}
        />
    );


}
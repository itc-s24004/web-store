import { AppAPI } from "@/libs/api";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";
import { PageView } from "./view";
import { genNextRequestParams } from "../api/app/api";
import z from "zod";

export const instant = false;

const PAGE_SIZE = 20;
const MAX_PAGE = Math.floor(Number.MAX_SAFE_INTEGER / PAGE_SIZE);
const PAGE_PARAM = z.string()
    .regex(/^[1-9]\d*$/)
    .transform(Number)
    .refine((page) => Number.isSafeInteger(page) && page <= MAX_PAGE)
    .catch(1);

export default async function Page({ searchParams }: genNextRequestParams<undefined, "page">) {
    await connection();

    const rawPage = (await searchParams).page;
    const page = PAGE_PARAM.parse(typeof rawPage === "string" ? rawPage : undefined);

    const email = await AppAPI.session.getEmail();
    const products = AppDB.product.page.model.get(page, PAGE_SIZE, true);
    const user = email ? AppDB.user.email.detailMin.getCache(email) : undefined;

    return <PageView page={page} pageSize={PAGE_SIZE} products={products} user={user} />;
}